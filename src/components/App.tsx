// import { Route } from 'react-router-dom';
import Header from './Header';
import Home from '../app/home/page';
import Login from '../app/login/page';
import SelectGenre from '../app/select-genre/page';
import Calculations from '../app/calculations/page';
import SelectSpm from '../app/select-spm/page';
import Confirm from '../app/confirm/page';
import Playlist from '../app/playlist/page';
import SavedPlaylistContainer from './SavedPlaylistContainer';

export default function App() {
    return (
        <div className="App">
            {/* <Route path="/" component={Header} /> */}
            <main>
                hello?
                {/* <Route exact path="/" component={Home} />

                <Route exact path="/calculations" component={Calculations} />
                <Route exact path="/saved-playlists" component={SavedPlaylistContainer} />
                <Route exact path="/select-spm" component={SelectSpm} />
                <Route exact path="/select-genre" component={SelectGenre} />
                <Route exact path="/confirm" component={Confirm} />
                <Route exact path="/playlist" component={Playlist} />

                <Route exact path="/login" component={Login} /> */}
            </main>
        </div>
    );
}
