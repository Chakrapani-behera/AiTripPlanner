import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";
import { ReactNode  } from "react";
import LayoutComponent from "@/components/layout/LayoutComponent";

type RootLayoutProps={
  children:ReactNode
}
export default function RootLayout({children}:RootLayoutProps){
  return(
    <html>
      <body>
       <AuthProvider>
        <LayoutComponent>
          {children}
        </LayoutComponent>
       </AuthProvider>
      </body>
    </html>
  )
}