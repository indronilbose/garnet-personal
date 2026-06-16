'use client';

import React, { useState } from 'react';
import ChatButton from './chat/ChatButton';
import ChatWindow from './chat/ChatWindow';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ContactDetails {
  name: string;
  mobile: string;
  email: string;
  topic: string;
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Welcome to Assimilate Technologies! I'm your friendly AI assistant, here to answer your questions about our innovative solutions, services, or anything else on your mind. How can I assist you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [awaitingContactDetails, setAwaitingContactDetails] = useState(false);
  const [lastUserMessage, setLastUserMessage] = useState('');
  const [contactDetailsProvided, setContactDetailsProvided] = useState(false);
  const [contactDetails, setContactDetails] = useState<ContactDetails>({
    name: '',
    mobile: '',
    email: '',
    topic: '',
  });
  const [showContactForm, setShowContactForm] = useState(false);

  const isGreeting = (input: string): boolean => {
    const greetings = ['hi', 'hello', 'hey', 'greetings', 'yo', 'hola', 'howdy'];
    const cleanedInput = input.trim().toLowerCase();
    return greetings.includes(cleanedInput) || cleanedInput.startsWith('hi ') || cleanedInput.startsWith('hello ');
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactDetails.name.trim()) {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Please provide at least your name.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('https://hotel-service.assimilate.co.in/email/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_name: contactDetails.name,
          user_mobile: contactDetails.mobile || 'Not provided',
          user_email: contactDetails.email || 'Not provided',
          // user_topic: contactDetails.topic || 'Not provided',
          user_message: contactDetails.topic || 'Not provided',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email via backend API');
      }

      const contactMethods = [];
      if (contactDetails.mobile) contactMethods.push(contactDetails.mobile);
      if (contactDetails.email) contactMethods.push(contactDetails.email);
      const contactText = contactMethods.length > 0 ? ` at ${contactMethods.join(' or ')}` : '';

      const conversationSummary = `Conversation Summary:
- Initial inquiry: ${lastUserMessage}
- Your details:
  - Name: ${contactDetails.name}
  - Mobile: ${contactDetails.mobile || 'Not provided'}
  - Email: ${contactDetails.email || 'Not provided'}`;

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Thank you, ${contactDetails.name}! Your details have been forwarded to our team.`,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setShowContactForm(false);
      setAwaitingContactDetails(false);
      setLastUserMessage('');
      setContactDetailsProvided(true);
    } catch (error) {
      console.error('Error sending email via backend API:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, there was an issue forwarding your details. Please try again or contact us directly at info@assimilatetechnologies.com.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // If contact details have already been provided, use Gemini API to answer
    if (contactDetailsProvided) {
      try {
        console.log(`${process.env.NEXT_PUBLIC_GEMINI_API_URL}?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`, "---------keys")
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_GEMINI_API_URL}?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are a helpful AI assistant for Assimilate Technologies, a global IT solutions provider. The platform allows users to:
                        About Assimilate Technologies:
                        - A global IT solutions provider specializing in custom software development, AI and Machine Learning solutions, digital transformation, and more.
                        - Services include: Custom Software Development, AI-ML Solutions, UI/UX Design, No-code/Low-code Platforms, Digital Transformation, Cloud Computing, Cloud Migration, Enterprise Mobility Solutions (App Development), Web Design and Development, Big Data Analytics, HRMS, CRM, REMS (Real Estate Management System), TakeIn LMS (Learning Management System), Salesforce Implementation (Sales Cloud, Service Cloud, Marketing Cloud, CPQ, Commerce Cloud, etc.), DevOps, and AWS.
                        - Served over 500 global clients across 10+ countries, delivering 1000+ projects with 900+ internal trainings and 100+ domain experts across 10+ service verticals, focusing on next-generation IT solutions to elevate businesses.
                        - Founded in 2018, headquartered in Pune, India, with a branch office in the USA and Aundh, India.
                        - Headquarters Address: 2nd Floor, Signet Corner, S. No. 134/5+6, Baner, Pune - 411045, Maharashtra, India (also listed as S NO 76/3T07, Swastrishri Apt, Flat-13, New Sangavi, Pune - 411061, and 102 Kate Banger, Krushna Chowk, Pimple Gurav, Pune - 411061, Above Bank of Baroda).
                        - Branch Office: Located in the USA (exact address not specified in available data) and Aundh, Pune.
                        - Contact Information: Email: info@" + "assimilatetechnologies.com, Phone: +91 88888 99151 (India), +1 860 251 9229 (USA), +91 7020595590 (alternate India number).
                        - Number of Branches: At least three (headquarters in Pune, India; Aundh, India; and one branch in the USA).
                        - Vision and Mission: To be the leading provider of innovative IT solutions, delivering high-quality services that drive efficiency, growth, and success.
                        - Core Values: Integrity, client-centricity, innovation, collaboration, and excellence.
                        - Notable Projects: KUULIE (20% transport cost reduction, 30% productivity increase), Dine-Now-Pay-Later (India’s first fintech dining solution), TakeInLMX (robust LMS for enhanced learning).
                        - Team: Led by CEO Sanjay Taskar and CTO Mahadev Punekar, with 51-200 employees across 20+ teams, including development, marketing, HR (Shivani Patil, career@assimilatetechnologies.com), and accounts (Megha Rane, mrane@assimilatetechnologies.com). Specializes in Python, Java, React, Node.js, TensorFlow, AWS, Flutter, and Swift.
                        - Workplace: Hybrid with flexible hours, 11 paid holidays, and benefits like birthday leaves. Office at Signet Corner, Baner, Pune, operates 9:30 AM TO 6:30 PM, Monday To Friday, with facilities like a cafeteria, guest Wi-Fi, and 24/7 security.
                        - Next-Gen IT Solutions for Future-Ready Businesses:
                        - Slogan: Unlocking Innovation with Smart Solutions for a Smarter Tomorrow.
                        - Approach: Simplify. Strategize. Deliver. Streamlined processes, strategic planning, and efficient execution for tailored technology solutions.
                        - On-Demand Services: Custom software development, AI/ML solutions, UI/UX design, no-code/low-code platforms, and comprehensive digital marketing to boost online presence.
                        - Key Solutions: Ai Calling, Dynamic CXO, Conversational ai, Arabic to English Translator, Doffer insurance Auto Form Fill, Event Registration, ERP Next, HRMS, healthcare solutions, real estate management, and distribution management systems, all with seamless integration and scalability.
                        - Achievements: 300+ satisfied enterprise customers, 200+ years of combined experience, and a collaborative partner ecosystem for outcome-oriented solutions.
                        Answer this user question helpfully and concisely, using the provided context about the platform and Assimilate Technologies: ${inputMessage}`,
                    },
                  ],
                },
              ],
            }),
          }
        );

        if (!response.ok) {
          throw new Error('Failed to get response from Gemini API');
        }

        const data = await response.json();
        const botResponse =
          data.candidates?.[0]?.content?.parts?.[0]?.text ||
          "I'm sorry, I couldn't process your request. Please try again.";

        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: botResponse,
          isUser: false,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, botMessage]);
      } catch (error) {
        console.error('Error calling Gemini API:', error);
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "I'm sorry, there was an error processing your request. Please try again later.",
          isUser: false,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // Check if the message is a greeting
    if (isGreeting(inputMessage)) {
      setLastUserMessage(inputMessage);
      setAwaitingContactDetails(true);
      setShowContactForm(true);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Thanks for reaching out! Please fill out the form below with your name, mobile number, and email.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
      return;
    }

    // If not awaiting contact details, ask for them
    if (!awaitingContactDetails) {
      setLastUserMessage(inputMessage);
      setAwaitingContactDetails(true);
      setShowContactForm(true);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Thanks for reaching out! Please fill out the form below with your name, mobile number, and email.',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
  };

  return (
    <>
      <ChatButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
      {isOpen && (
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          inputMessage={inputMessage}
          setInputMessage={setInputMessage}
          onSendMessage={sendMessage}
          showContactForm={showContactForm}
          contactDetails={contactDetails}
          setContactDetails={setContactDetails}
          onFormSubmit={handleFormSubmit}
        />
      )}
    </>
  );
};

export default ChatWidget;