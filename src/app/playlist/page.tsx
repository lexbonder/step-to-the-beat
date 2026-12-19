'use client';
import { useEffect, useState } from 'react';
// import { connect } from 'react-redux';
// import { withRouter } from 'react-router-dom';
import { createNewPlaylist, populatePlaylist, getPlaylistData } from '../../apiCalls';
import { savePlaylist } from '../../actions/actions';
import { playlistCleaner } from '../../dataCleaner';
// import PropTypes from 'prop-types';

import '../../../styles/Playlist.css';

export default function Playlist(props) {
    const { playlist } = props;
    const [playlistName, setPlaylistName] = useState('');
    const [errorStatus, setErrorStatus] = useState('');
    const [selectedTracks, setSelectedTracks] = useState([]);
    const [page, setPage] = useState(2);

    useEffect(() => {
        window.addEventListener('scroll', getMoreSongs);
        const { user, newSeed } = props;
        const { spm, genre } = newSeed;
        const playlistName = `${user.name}'s ${spm} SPM, ${genre} playlist`;
        setPlaylistName(playlistName);

        return () => {
            window.removeEventListener('scroll', getMoreSongs);
        };
    }, []);

    const playlistToRender = () => {
        return playlist.map((track) => (
            <div
                onClick={() => selectTrack(track.uri)}
                key={track.id}
                className={`
          track 
          ${selectedTracks.includes(track.uri) ? 'selected' : ''}`}
                id={track.id}
            >
                <input type="checkbox" className="checkbox" id={track.uri} onClick={() => selectTrack(track.uri)} />
                <div>
                    <h4 className="song-title">{track.title}</h4>
                    <h4 className="song-artist">{track.artist}</h4>
                </div>
            </div>
        ));
    };

    const selectTrack = (uri) => {
        const selected = document.getElementById(uri);
        selected.checked = !selected.checked;
        saveChecked();
    };

    const toggleSelectAll = (event) => {
        const { checked } = event.target;
        const allCheckboxes = document.querySelectorAll('.checkbox');
        if (checked) {
            allCheckboxes.forEach((checkbox) => (checkbox.checked = true));
            saveChecked();
        } else {
            allCheckboxes.forEach((checkbox) => (checkbox.checked = false));
            saveChecked();
        }
    };

    const saveChecked = () => {
        const allCheckboxes = document.querySelectorAll('.checkbox');
        let selectedTracks = [];
        allCheckboxes.forEach((checkbox) => {
            if (checkbox.checked) {
                selectedTracks.push(checkbox.id);
            }
        });
        setSelectedTracks(selectedTracks);
    };

    const sendToSpotify = async () => {
        const { user, accessToken } = props;
        try {
            const playlistResponse = await createNewPlaylist(user.id, accessToken, playlistName);
            const { playlistId } = playlistResponse;
            populatePlaylist(user.id, playlistId, accessToken, selectedTracks);
            changeButton();
        } catch (error) {
            setErrorStatus(error.message);
        }
    };

    const changeButton = () => {
        const sendButton = document.querySelector('.send');
        sendButton.innerText = 'Playlist Sent!';
        sendButton.setAttribute('disabled', true);
    };

    const getMoreSongs = async () => {
        const { newSeed, accessToken } = props;
        const height = document.documentElement.offsetHeight;
        const offset = document.documentElement.scrollTop + window.innerHeight;
        if (height === offset && page <= 5) {
            try {
                const rawPlaylistData = await getPlaylistData(newSeed.spm, newSeed.genre, accessToken, page * 20);
                const cleanedPlaylist = playlistCleaner(rawPlaylistData.tracks);
                const nextPage = page + 1;
                setPage(nextPage);
                props.savePlaylist(cleanedPlaylist);
            } catch (error) {
                setErrorStatus(error.message);
            }
        }
    };

    return (
        <div>
            <div className="playlist-header">
                <div className="playlist-header-top">
                    <h2>{playlistName}</h2>
                    <button
                        disabled={!selectedTracks.length || selectedTracks.length > 100}
                        className="buttons send"
                        onClick={sendToSpotify}
                    >
                        Send to Spotify
                    </button>
                </div>
                <div className="playlist-header-bottom">
                    <div className="select-all-box">
                        <p>All</p>
                        <input type="checkbox" id="select-all" onClick={toggleSelectAll} />
                    </div>
                    <h2>{`${selectedTracks.length} of ${playlist.length}
              selected (max 100)`}</h2>
                </div>
            </div>
            <div className="playlist">
                {playlistToRender()}
                {/*<button
            className='buttons more-songs'
            disabled={state.page > 5}
            onClick={getMoreSongs}>Get More Songs
          </button>*/}
            </div>
        </div>
    );
}

// const { arrayOf, shape, string, number, func } = PropTypes;

// Playlist.propTypes = {
//   playlist: arrayOf(shape({
//     artist: string,
//     title: string,
//     id: string,
//     uri: string
//   })),
//   newSeed: shape({
//     spm: number,
//     genre: string
//   }),
//   user: shape({
//     name: string,
//     id: string
//   }),
//   accessToken: string,
//   savePlaylist: func
// };

export const MSTP = (store) => ({
    playlist: store.playlist,
    newSeed: store.newSeed,
    user: store.user,
    accessToken: store.accessToken,
});

export const MDTP = (dispatch) => ({
    savePlaylist: (playlist) => dispatch(savePlaylist(playlist)),
});

// export default withRouter(connect(MSTP, MDTP)(Playlist));

// {<input
//             className='summary'
//             onChange={changePlaylistName}
//             value={state.playlistName}
//           />}
// console.log('updated')
//

// changePlaylistName = (event) => {
//   const playlistName = event.target.value;
//   setState({playlistName});
// }
