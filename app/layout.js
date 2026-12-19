import "./globals.scss";
import StoreProvider from "./store-provider";
import ThemeProvider from "./theme-provider";
import BottomNavigation from "../components/BottomNavigation/BottomNavigation";

export const metadata = {
    title: "Thoughts",
    description: "A space for your thoughts.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning>
                <ThemeProvider>
                    <StoreProvider>
                        {children}
                        <BottomNavigation />
                    </StoreProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
