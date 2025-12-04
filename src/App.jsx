import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
gsap.registerPlugin(Draggable)
import { Navbar, Welcome, Dock} from '#components';
import {Resume, Sarfari, Terminal, Finder, Text, ImageWindow, Contact} from '#windows';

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
        </main>
    );
};

export default App;