'use client';
import { useEffect, useState } from 'react';
// import { connect } from 'react-redux';
// import { withRouter } from 'react-router-dom';
import { getUserContent } from '../firebaseCalls';
import {
    logOutUser,
    clearAccessToken,
    saveAccessToken,
    logInUser,
    saveUser,
    seedsFromFirebase,
    genresFromFirebase,
    spmsFromFirebase,
} from '../actions/actions';
// import PropTypes from 'prop-types';

import '../../styles/Header.css';

export default function Header(props) {
    const [menuOpen, setMenuOpen] = useState('hide');
    const [errorState, setErrorState] = useState('');

    useEffect(() => {
        // const loadHeader = async () => {
        //     const { loggedIn, saveUser, logInUser, saveAccessToken } = props;
        //     if (!loggedIn && localStorage.currentUser) {
        //         const retrieved = localStorage.getItem('currentUser');
        //         const currentUser = JSON.parse(retrieved);
        //         logInUser();
        //         saveUser(currentUser.user);
        //         saveAccessToken(currentUser.accessToken);
        //         try {
        //             const userContent = await getUserContent(currentUser.user.id);
        //             reloadUserContent(userContent);
        //         } catch (error) {
        //             setErrorState(error.message);
        //         }
        //     }
        // };
        // loadHeader();
    }, []);

    const reloadUserContent = (userContent) => {
        const { history, seedsFromFirebase, genresFromFirebase, spmsFromFirebase } = props;
        if (userContent.val()) {
            const { savedGenres, savedSeeds, savedSpms } = userContent.val();
            seedsFromFirebase(Object.values(savedSeeds || {}));
            genresFromFirebase(savedGenres);
            spmsFromFirebase(savedSpms);
        }
        history.push('/saved-playlists');
    };

    const hideLogOut = () => {
        setMenuOpen('hide');
    };

    const showLogOut = () => {
        setMenuOpen('show');
    };

    const handleLogOut = () => {
        const { logOutUser, clearAccessToken, history } = props;
        logOutUser();
        clearAccessToken();
        localStorage.removeItem('currentUser');
        history.push('/');
    };

    const handleHomeButton = () => {
        const { history } = props;
        history.push('/saved-playlists');
    };

    const pageName = () => {
        const { pathname } = props?.location || '';
        switch (pathname) {
            case '/saved-playlists':
                return 'My Playlists';
            case '/select-spm':
                return 'Steps Per Minute';
            case '/calculations':
                return 'Calculate SPM';
            case '/select-genre':
                return 'Select Genre';
            case '/confirm':
                return 'Confirm';
            case '/playlist':
                return 'View Playlist';
            default:
                return '';
        }
    };

    const userGreeting = () => {
        const { user, loggedIn } = props;
        if (!loggedIn) {
            return (
                <header>
                    <h2 onClick={handleHomeButton} className="home-button">
                        <i className="fas fa-home"></i>
                    </h2>
                    <h2 className="page-name">{pageName() + 'hahahaha '}</h2>
                    <div className="menu-wrapper">
                        <img className="profile-pic" src={user?.image || ''} alt="profile" />
                        <div className="menu" onMouseEnter={showLogOut} onMouseLeave={hideLogOut}>
                            <p className={`log-out ${menuOpen}`} onClick={handleLogOut}>
                                Log Out
                            </p>
                        </div>
                    </div>
                </header>
            );
        }
    };

    return <div>{userGreeting()}</div>;
}

// const { bool, shape, string, func } = PropTypes;

// Header.propTypes = {
//   loggedIn: bool,
//   user: shape({
//     name: string,
//     id: string
//   }),
//   logOutUser: func,
//   clearAccessToken: func,
//   history: shape({
//     push: func
//   }),
//   location: shape({
//     pathname: string
//   }),
//   seedsFromFirebase: func,
//   genresFromFirebase: func,
//   spmsFromFirebase: func
// };

export const MSTP = ({ loggedIn, user }) => ({
    loggedIn,
    user,
});

export const MDTP = (dispatch) => ({
    logOutUser: () => dispatch(logOutUser()),
    clearAccessToken: () => dispatch(clearAccessToken()),
    logInUser: () => dispatch(logInUser()),
    saveAccessToken: (accessToken) => dispatch(saveAccessToken(accessToken)),
    saveUser: (user) => dispatch(saveUser(user)),
    seedsFromFirebase: (seeds) => dispatch(seedsFromFirebase(seeds)),
    genresFromFirebase: (genres) => dispatch(genresFromFirebase(genres)),
    spmsFromFirebase: (spms) => dispatch(spmsFromFirebase(spms)),
});

// export default withRouter(connect(MSTP, MDTP)(Header));
