'use client';
import React, { Component, useEffect } from 'react';
import SavedPlaylist from '../app/saved-playlist/page';
// import { withRouter } from 'react-router-dom';
// import { connect } from 'react-redux';
// import PropTypes from 'prop-types';

import '../../styles/SavedPlaylistContainer.css';

export default function SavedPlaylistContainer(props) {
    useEffect(() => {
        savedPlaylistsToRender();
    }, [props.recentSeeds]);

    const savedPlaylistsToRender = () => {
        const { recentSeeds } = props;
        if (recentSeeds.length) {
            return recentSeeds.map((seed, index) => <SavedPlaylist key={index} seed={seed} />);
        } else {
            return <h1 className="no-playlists">You do not have any favorite playlists!</h1>;
        }
    };

    const handleClick = () => {
        props.history.push('/select-spm');
    };

    return (
        <div className="SavedPlaylistContainer">
            <button className="buttons new-playlist" onClick={handleClick}>
                Get New Playlist
            </button>
            <div>{savedPlaylistsToRender()}</div>
        </div>
    );
}

// const { arrayOf, shape, number, string, func } = PropTypes;

// SavedPlaylistContainer.propTypes = {
//   recentSeeds: arrayOf(shape({
//     spm: number,
//     genre: string
//   })),
//   history: shape({
//     push: func
//   })
// };

export const MSTP = ({ recentSeeds }) => ({ recentSeeds });

// export default withRouter(connect(MSTP)(SavedPlaylistContainer));
