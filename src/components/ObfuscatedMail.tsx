"use client";

import React, { useState, useEffect } from "react";

interface Props {
    email: string;
    className?: string; 
}

const ObfuscatedMail = ({ email, className }: Props) => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
     
        return <span className={className}>{email.replace("@", " [at] ")}</span>;
    }


    return (
        <a href={`mailto:${email}`} className={className}>
            {email}
        </a>
    );
};

export default ObfuscatedMail;
