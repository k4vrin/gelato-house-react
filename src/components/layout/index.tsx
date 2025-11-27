import {Header} from "./header.tsx";
import {Footer} from "./footer.tsx";
import * as React from "react";

export function Layout({children}: React.PropsWithChildren) {
    return (
        <>
            <Header/>
            <main>
                {children}
            </main>
            <Footer/>
        </>
    )
}