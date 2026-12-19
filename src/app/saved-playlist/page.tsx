'use client';
import { useState } from 'react';
// import { connect } from 'react-redux';
// import { withRouter } from 'react-router-dom';
import { savePlaylist, selectSeed, deleteSeed } from '../../actions/actions';
import { getPlaylistData } from '../../apiCalls';
import { playlistCleaner } from '../../dataCleaner';
import { deleteFirebaseSeed } from '../../firebaseCalls';
// import PropTypes from 'prop-types';

import '../../../styles/SavedPlaylist.css';

export default function SavedPlaylist(props) {
    const { seed, user } = props;
    const [errorState, setErrorState] = useState('');

    const handleClick = async () => {
        const { seed, accessToken, history } = props;
        const { spm, genre } = seed;
        try {
            const rawPlaylistData = await getPlaylistData(spm, genre, accessToken);
            const cleanedPlaylist = playlistCleaner(rawPlaylistData.tracks);
            props.savePlaylist(cleanedPlaylist);
            props.selectSeed(seed);
            history.push('/playlist');
        } catch (error) {
            setErrorState(error.message);
        }
    };

    const handleDeleteButton = () => {
        const { deleteSeed, seed, user } = props;
        deleteFirebaseSeed(user.id, seed.id);
        deleteSeed(seed.id);
    };

    return (
        <div className="saved-playlist">
            <div>
                <h2 className="playlist-name">{`${user.name}'s ${seed.spm} SPM, ${seed.genre} playlist`}</h2>
                <h3 className="playlist-details">
                    {seed.spm} SPM &bull; {seed.genre}
                </h3>
            </div>
            <button className="buttons" onClick={handleClick}>
                View
            </button>
            <button id={seed.id} onClick={handleDeleteButton} className="buttons delete">
                X
            </button>
        </div>
    );
}

// const { string, func, shape, number } = PropTypes;

// SavedPlaylist.propTypes = {
//   user: shape({
//     name: string,
//     id: string,
//     image: string
//   }),
//   accessToken: string,
//   savePlaylist: func,
//   selectSeed: func,
//   seed: shape({
//     spm: number,
//     genre: string
//   }),
//   deleteSeed: func
// };

export const MSTP = ({ accessToken, user }) => ({ accessToken, user });

export const MDTP = (dispatch) => ({
    savePlaylist: (playlist) => dispatch(savePlaylist(playlist)),
    selectSeed: (seed) => dispatch(selectSeed(seed)),
    deleteSeed: (id) => dispatch(deleteSeed(id)),
});

// export default withRouter(connect(MSTP, MDTP)(SavedPlaylist));
