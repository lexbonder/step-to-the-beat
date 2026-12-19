import { Metadata } from 'next';
import { ReactNode } from 'react';

import '../../styles/normalize.css';
import '../../styles/index.css';
import Header from '../components/Header';

export const metadata: Metadata = {
    title: 'Step to the Beat',
    description: 'BPM based playlist creator',
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <head>
                <title>Step to the Beat</title>
            </head>
            <body>
                {/* <Header /> */}
                <div id="root" className="App">
                    {children}
                </div>
            </body>
        </html>
    );
}
