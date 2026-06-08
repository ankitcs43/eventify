import React, { createContext, useState, useEffect } from 'react';
import { initialEvents, initialTransactions } from '../data/mockData';

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('eventify_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('eventify_transactions');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('eventify_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [userRole, setUserRole] = useState(() => {
    const saved = localStorage.getItem('eventify_role');
    return saved ? saved : 'user'; // 'user' or 'admin'
  });

  const [currentUser] = useState({
    name: 'Alex Rivers',
    email: 'alex@rivers.dev',
  });

  // Sync state to local storage on changes
  useEffect(() => {
    localStorage.setItem('eventify_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('eventify_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('eventify_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('eventify_role', userRole);
  }, [userRole]);

  // Actions
  const toggleRole = () => {
    setUserRole(prev => (prev === 'user' ? 'admin' : 'user'));
  };

  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
      ticketsTotal: parseInt(eventData.ticketsTotal, 10) || 100,
      ticketsLeft: parseInt(eventData.ticketsTotal, 10) || 100,
      price: parseFloat(eventData.price) || 0,
      featured: !!eventData.featured
    };
    setEvents(prev => [newEvent, ...prev]);
    return newEvent;
  };

  const updateEvent = (eventId, updatedData) => {
    setEvents(prev =>
      prev.map(evt => {
        if (evt.id === eventId) {
          const ticketsTotal = parseInt(updatedData.ticketsTotal, 10) || evt.ticketsTotal;
          // Recalculate ticketsLeft based on difference in total tickets
          const diff = ticketsTotal - evt.ticketsTotal;
          const ticketsLeft = Math.max(0, evt.ticketsLeft + diff);

          return {
            ...evt,
            ...updatedData,
            ticketsTotal,
            ticketsLeft,
            price: parseFloat(updatedData.price) || 0
          };
        }
        return evt;
      })
    );
  };

  const deleteEvent = (eventId) => {
    setEvents(prev => prev.filter(evt => evt.id !== eventId));
    // Optionally clean up bookings or mark transactions as cancelled
  };

  const bookTickets = (eventId, quantity, cardholderName, cardholderEmail) => {
    const event = events.find(evt => evt.id === eventId);
    if (!event || event.ticketsLeft < quantity) return { success: false, message: 'Not enough tickets available.' };

    const price = event.price;
    const amountPaid = price * quantity;
    const timestamp = new Date().toISOString();
    const txId = `tx-${Math.floor(100000 + Math.random() * 900000)}`;
    const bookingId = `bk-${Math.floor(100000 + Math.random() * 900000)}`;

    // Update tickets count in event
    setEvents(prev =>
      prev.map(evt => {
        if (evt.id === eventId) {
          return { ...evt, ticketsLeft: evt.ticketsLeft - quantity };
        }
        return evt;
      })
    );

    // Create a new transaction log
    const newTransaction = {
      id: txId,
      eventId,
      eventTitle: event.title,
      buyerName: cardholderName || currentUser.name,
      buyerEmail: cardholderEmail || currentUser.email,
      ticketsPurchased: quantity,
      amountPaid,
      timestamp,
      status: 'Success'
    };
    setTransactions(prev => [newTransaction, ...prev]);

    // Create user booking pass
    const newBooking = {
      id: bookingId,
      transactionId: txId,
      eventId,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventLocation: event.location,
      ticketsPurchased: quantity,
      amountPaid,
      timestamp,
      qrCodeContent: `EVENTIFY:${bookingId}:${eventId}:${quantity}`
    };
    setBookings(prev => [newBooking, ...prev]);

    return { success: true, booking: newBooking };
  };

  return (
    <EventContext.Provider
      value={{
        events,
        transactions,
        bookings,
        userRole,
        currentUser,
        toggleRole,
        addEvent,
        updateEvent,
        deleteEvent,
        bookTickets
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
