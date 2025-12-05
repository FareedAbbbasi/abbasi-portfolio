import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
gsap.registerPlugin(Draggable)
import {Navbar, Welcome, Dock, Home} from '#components';
import {Resume, Sarfari, Terminal, Finder, Text, ImageWindow, Contact} from '#windows';
import Photos from "#windows/Photos.jsx";

const App = () => {
    return (
        <main>
            <Navbar />
            <Welcome />
            <Dock />

            <Terminal />
            <Sarfari />
            <Resume />
            <Finder />
            <Text/>
            <ImageWindow/>
            <Contact />
            <Photos />
            <Home />
        </main>
    );
};

export default App;