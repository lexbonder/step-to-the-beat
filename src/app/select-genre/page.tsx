'use client';
import { useState } from 'react';
// import { connect } from 'react-redux';
// import { withRouter } from 'react-router-dom';
import { genres } from '../../genre-list';
import { selectGenre, saveRecentGenre } from '../../actions/actions';
// import PropTypes from 'prop-types';

import '../../../styles/SelectGenre.css';

export default function SelectGenre(props) {
    const [searchParam, setSearchParam] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('');

    const getGenres = () => {
        const filteredGenres = genres.filter((genre) => genre.toLowerCase().includes(searchParam.toLowerCase()));
        return filteredGenres.map((genre, index) => (
            <li key={index} onClick={makeSelection}>
                {genre}
            </li>
        ));
    };

    const makeSelection = (event) => {
        document.querySelectorAll('li').forEach((item) => item.classList.remove('selected'));
        event.target.classList.add('selected');
        setSelectedGenre(event.target.innerText);
    };

    const handleClick = () => {
        const { history } = props;
        const genre = selectedGenre.toLowerCase();
        props.selectGenre(genre);
        props.saveRecentGenre(genre);
        history.push('/confirm');
    };

    const handleSearchParam = (event) => {
        document.querySelectorAll('li').forEach((item) => item.classList.remove('selected'));
        const searchParam = event.target.value;
        setSearchParam(searchParam);
        setSelectedGenre('');
    };

    const handleBackButton = () => {
        const { history } = props;
        history.push('/select-spm');
    };

    return (
        <div className="SelectGenre">
            <input
                type="text"
                placeholder="Search"
                className="search-bar"
                value={searchParam}
                onChange={handleSearchParam}
            />
            <ul>{getGenres()}</ul>
            <div className="button-wrapper">
                <button className="buttons back-buttons" onClick={handleBackButton}>
                    Back
                </button>
                <button onClick={handleClick} disabled={!selectedGenre} className="buttons">
                    Confirm
                </button>
            </div>
        </div>
    );
}

// const { func, shape } = PropTypes;

// SelectGenre.propTypes = {
//   selectGenre: func,
//   saveRecentGenre: func,
//   history: shape({
//     path: func
//   })
// };

export const MDTP = (dispatch) => ({
    selectGenre: (genre) => dispatch(selectGenre(genre)),
    saveRecentGenre: (genre) => dispatch(saveRecentGenre(genre)),
});

// export default withRouter(connect(null, MDTP)(SelectGenre));
