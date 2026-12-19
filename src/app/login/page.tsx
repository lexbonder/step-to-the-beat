'use client';
import { useEffect, useState } from 'react';
// import { connect } from 'react-redux';
// import { withRouter } from 'react-router-dom';
import { userCleaner } from '../../dataCleaner.js';
import {
    saveAccessToken,
    logInUser,
    saveUser,
    seedsFromFirebase,
    genresFromFirebase,
    spmsFromFirebase,
} from '../../actions/actions.js';
import { getUserName } from '../../apiCalls.js';
import { getUserContent } from '../../firebaseCalls.js';
import dynamic from 'next/dynamic.js';
// import PropTypes from 'prop-types';

export default function Login(props) {
    const [errorMessage, setErrorMessage] = useState('');

    const LoadingGif = dynamic(() => import('../../components/LoadingGif'), { ssr: false });

    useEffect(() => {
        // const { location, history, saveAccessToken, logInUser } = props;
        // if (location.hash) {
        //     const fullHash = location.hash.substr(1);
        //     const accessToken = fullHash.split('&')[0].split('=')[1];
        //     saveAccessToken(accessToken);
        //     logInUser();
        // } else {
        //     alert('You were not signed in');
        //     history.push('/');
        // }
    }, []);

    useEffect(() => {
        // const updatePage = async () => {
        //     const { accessToken } = props;
        //     try {
        //         const rawUser = await getUserName(accessToken);
        //         const user = userCleaner(rawUser);
        //         props.saveUser(user);
        //         getContentFromFirebase(user.id);
        //         saveUserInLocal(user, accessToken);
        //     } catch (error) {
        //         setErrorMessage(error.message);
        //     }
        // };
        // updatePage();
    }, []);

    const saveUserInLocal = (user, accessToken) => {
        const currentUser = { user, accessToken };
        const stringified = JSON.stringify(currentUser);
        localStorage.setItem('currentUser', stringified);
    };

    const getContentFromFirebase = async (userId) => {
        try {
            const userContent = await getUserContent(userId);
            redirectUser(userContent);
        } catch (error) {
            setErrorMessage(error.message);
        }
    };

    const redirectUser = (userContent) => {
        const { history, seedsFromFirebase, genresFromFirebase, spmsFromFirebase } = props;
        if (!userContent.val()) {
            history.push('/select-spm');
        } else {
            const { savedGenres, savedSeeds, savedSpms } = userContent.val();
            seedsFromFirebase(Object.values(savedSeeds || {}));
            genresFromFirebase(savedGenres);
            spmsFromFirebase(savedSpms);
            history.push('/saved-playlists');
        }
    };

    return (
        <div>
            <LoadingGif />
            {errorMessage}
        </div>
    );
}

// const { string, func, object } = PropTypes;

// Login.propTypes = {
//   accessToken: string,
//   saveAccessToken: func,
//   logInUser: func,
//   saveUser: func,
//   seedsFromFirebase: func,
//   genresFromFirebase: func,
//   spmsFromFirebase: func,
//   location: object,
//   history: object
// };

export const MSTP = ({ accessToken }) => ({ accessToken });

export const MDTP = (dispatch) => ({
    saveAccessToken: (accessToken) => dispatch(saveAccessToken(accessToken)),
    logInUser: () => dispatch(logInUser()),
    saveUser: (user) => dispatch(saveUser(user)),
    seedsFromFirebase: (seeds) => dispatch(seedsFromFirebase(seeds)),
    genresFromFirebase: (genres) => dispatch(genresFromFirebase(genres)),
    spmsFromFirebase: (spms) => dispatch(spmsFromFirebase(spms)),
});

// export default withRouter(connect(MSTP, MDTP)(Login));
