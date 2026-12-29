const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt,
  GraphQLList, GraphQLNonNull, GraphQLEnumType, GraphQLInputObjectType,
  GraphQLError
} = require('graphql');

const app = express();
const PORT = process.env.PORT || 3004;

// Sample in-memory data. Restarting the server resets bookings.
const trains = [
  { id: 'T1', trainNumber: '12001', name: 'City Express', source: 'Delhi', destination: 'Jaipur', availableSeats: 3 },
  { id: 'T2', trainNumber: '12951', name: 'Capital Superfast', source: 'Delhi', destination: 'Mumbai', availableSeats: 0 },
  { id: 'T3', trainNumber: '12414', name: 'Intercity', source: 'Jaipur', destination: 'Delhi', availableSeats: 5 }
];
const passengers = [
  { id: 'P1', name: 'Aarav Sharma', age: 21 },
  { id: 'P2', name: 'Riya Verma', age: 22 }
];
const bookings = [];
let pnrCounter = 100001;

const SeatClass = new GraphQLEnumType({
  name: 'SeatClass',
  values: { SLEEPER: { value: 'SLEEPER' }, AC_3: { value: 'AC_3' }, AC_2: { value: 'AC_2' } }
});

const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: {
    id: { type: new GraphQLNonNull(GraphQLString) },
    trainNumber: { type: GraphQLString }, name: { type: GraphQLString },
    source: { type: GraphQLString }, destination: { type: GraphQLString },
    availableSeats: { type: GraphQLInt }
  }
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: GraphQLString }, name: { type: GraphQLString }, age: { type: GraphQLInt },
    bookings: { type: new GraphQLList(BookingType), resolve: passenger => bookings.filter(b => b.passengerId === passenger.id) }
  })
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: {
    pnr: { type: GraphQLString },
    train: { type: TrainType, resolve: booking => trains.find(t => t.id === booking.trainId) || null },
    passenger: { type: PassengerType, resolve: booking => passengers.find(p => p.id === booking.passengerId) || null },
    seatClass: { type: SeatClass },
    status: { type: GraphQLString }
  }
});

const BookingInput = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLString) },
    passengerId: { type: new GraphQLNonNull(GraphQLString) },
    seatClass: { type: new GraphQLNonNull(SeatClass) }
  }
});

const Query = new GraphQLObjectType({
  name: 'Query',
  fields: {
    searchTrains: {
      type: new GraphQLList(TrainType),
      args: { source: { type: new GraphQLNonNull(GraphQLString) }, destination: { type: new GraphQLNonNull(GraphQLString) } },
      resolve: (_, { source, destination }) => trains.filter(t =>
        t.source.toLowerCase() === source.toLowerCase() &&
        t.destination.toLowerCase() === destination.toLowerCase())
    },
    bookingByPNR: {
      type: BookingType,
      args: { pnr: { type: new GraphQLNonNull(GraphQLString) } },
      resolve: (_, { pnr }) => bookings.find(b => b.pnr === pnr) || null
    }
  }
});

const Mutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    bookTicket: {
      type: BookingType,
      args: { input: { type: new GraphQLNonNull(BookingInput) } },
      resolve: (_, { input }) => {
        const train = trains.find(t => t.id === input.trainId);
        if (!train) throw new GraphQLError('Train not found.');
        const passenger = passengers.find(p => p.id === input.passengerId);
        if (!passenger) throw new GraphQLError('Passenger not found.');
        if (train.availableSeats <= 0) throw new GraphQLError('Booking failed: no seats available on this train.');
        train.availableSeats -= 1;
        const booking = {
          pnr: String(pnrCounter++),
          trainId: train.id,
          passengerId: passenger.id,
          seatClass: input.seatClass,
          status: 'CONFIRMED'
        };
        bookings.push(booking);
        return booking;
      }
    },
    cancelTicket: {
      type: BookingType,
      args: { pnr: { type: new GraphQLNonNull(GraphQLString) } },
      resolve: (_, { pnr }) => {
        const booking = bookings.find(b => b.pnr === pnr);
        if (!booking) throw new GraphQLError('Booking not found for the supplied PNR.');
        if (booking.status === 'CANCELLED') throw new GraphQLError('This booking has already been cancelled.');
        booking.status = 'CANCELLED';
        const train = trains.find(t => t.id === booking.trainId);
        if (train) train.availableSeats += 1;
        return booking;
      }
    }
  }
});

const schema = new GraphQLSchema({ query: Query, mutation: Mutation });
app.use('/graphql', graphqlHTTP({ schema, graphiql: true }));
app.listen(PORT, () => console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`));
