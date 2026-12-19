import Image from 'next/image';

import bacon from '../../public/loadingGifs/bacon-running.gif';
import bears from '../../public/loadingGifs/bears-running.gif';
import connie from '../../public/loadingGifs/connie-running.gif';
import gingerbreadGirl from '../../public/loadingGifs/gingerbread-girl-running.gif';
import goku from '../../public/loadingGifs/goku-running.gif';
import pikachu from '../../public/loadingGifs/pikachu-running.gif';
import roadrunner from '../../public/loadingGifs/roadrunner-running.gif';
import sonic from '../../public/loadingGifs/sonic-running.gif';
import spongeBob from '../../public/loadingGifs/spongebob-running.gif';

import '../../styles/LoadingGif.css';

const LoadingGif = () => {
    const gifs = [bacon, bears, connie, gingerbreadGirl, goku, pikachu, roadrunner, sonic, spongeBob];
    const randomGif = gifs[Math.floor(Math.random() * gifs.length)];
    return (
        <div className="LoadingGif">
            <h1>Loading...</h1>
            <img src={randomGif.src} alt="loading gif" />
        </div>
    );
};

export default LoadingGif;
