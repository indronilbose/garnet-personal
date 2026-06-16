"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../Container/Container";

export default function ErpCallToAction() {
    return (
        <section id="call-to-action" className="bg-gray-900 pb-16 md:pb-24 pt-4 relative transition-colors duration-300">
            <Container className="px-6 md:px-14">
                <div className="bg-gray-800 rounded-2xl p-8 md:p-12 text-center shadow-sm border border-gray-700 max-w-4xl mx-auto transition-colors duration-300">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                        Ready to unify your operations?
                    </h3>
                    <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                        See how much time and money you can save with a unified ERP system.
                    </p>
                    <Link
                        href="#erp-audit-form"
                        className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors group"
                        onClick={(e) => {
                            e.preventDefault();
                            const element = document.getElementById('erp-audit-form');
                            if (element) {
                                element.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                    >
                        Schedule a Free ERP Audit today
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </Container>
        </section>
    );
}
