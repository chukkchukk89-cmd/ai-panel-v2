import React from 'react';

export interface Bot {
    id: string;
    name: string;
    description: string;
    avatar: React.ReactNode;
    tokenLimit: number;
}
