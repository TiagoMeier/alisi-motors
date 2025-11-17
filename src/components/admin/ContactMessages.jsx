// src/components/admin/ContactMessages.jsx
import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase/config';

function ContactMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'contacto'), orderBy('timestamp', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Mensajes de Contacto</h2>
      <div className="space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between mb-2">
              <h3 className="font-bold text-lg">{msg.name}</h3>
              <span className="text-sm text-gray-500">
                {msg.timestamp?.toDate().toLocaleString()}
              </span>
            </div>
            <p className="text-gray-600">📧 {msg.email}</p>
            <p className="text-gray-600">📱 {msg.phone}</p>
            <p className="text-gray-600">🎯 {msg.interest}</p>
            <p className="mt-4 text-gray-800">{msg.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContactMessages;