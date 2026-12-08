"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

type OpenContact = (action?: string) => void;

const ContactActionContext = createContext<OpenContact>(() => {});

export function useContactAction() {
  return useContext(ContactActionContext);
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactAction, setContactAction] = useState("general");

  const openContact: OpenContact = (action = "general") => {
    setContactAction(action);
    setIsContactOpen(true);
  };

  return (
    <ContactActionContext.Provider value={openContact}>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar onOpenPartner={() => openContact("general")} />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <ContactModal
          key={contactAction}
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
          defaultAction={contactAction}
        />
      </div>
    </ContactActionContext.Provider>
  );
}
