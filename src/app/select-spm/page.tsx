'use client';
import { useEffect, useState } from 'react';
// import { connect } from 'react-redux';
// import { withRouter } from 'react-router-dom';
import { selectSpm, saveRecentSpm } from '../../actions/actions';
// import PropTypes from 'prop-types';
import '../../../styles/SelectSpm.css';

export default function SelectSpm(props) {
    const [selectedSpm, setSelectedSpm] = useState(0);

    useEffect(() => {
        getRecentSpms();
    }, [props.recentSpms]);

    const getRecentSpms = () => {
        const { recentSpms } = props;
        if (recentSpms && recentSpms.length) {
            return (
                <div>
                    <h3 className="recent-spms">Past SPM's</h3>
                    <ul className="spm-list">
                        {recentSpms.map((spm, index) => {
                            return (
                                <li key={index} onClick={selectRecent}>
                                    {spm}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            );
        }
    };

    const selectRecent = (event) => {
        const selection = parseInt(event.target.innerText, 10);
        setSelectedSpm(selection);
    };

    const handleClick = () => {
        const { recentSpms, history } = props;
        const { selection } = props.selectSpm(selectedSpm);
        if (!recentSpms.includes(selection)) {
            props.saveRecentSpm(selection);
        }
        history.push('/select-genre');
    };

    const handleChange = (event) => {
        const selection = parseInt(event.target.value, 10);
        setSelectedSpm(selection);
    };

    const handleBackButton = () => {
        const { history } = props;
        history.push('/saved-playlists');
    };

    const handleNewSpmButtion = () => {
        const { history } = props;
        history.push('/calculations');
    };

    return (
        <div className="SelectSpm">
            {getRecentSpms()}
            <h3 className="enter-spm">Your Steps Per Minute</h3>
            <input
                type="number"
                name="selection"
                className="select-spm-input"
                value={selectedSpm}
                placeholder="Enter SPM"
                onChange={handleChange}
            />
            <button onClick={handleNewSpmButtion} className="buttons new-spm-button">
                Calculate
            </button>
            <div className="button-wrapper">
                <button disabled={!selectedSpm} onClick={handleClick} className="buttons">
                    Select a Genre
                </button>
            </div>
        </div>
    );
}

// const { arrayOf, number, func, object } = PropTypes;

// SelectSpm.propTypes = {
//   recentSpms: arrayOf(number),
//   saveRecentSpm: func,
//   selectSpm: func,
//   history: object
// };

export const MSTP = ({ recentSpms }) => ({ recentSpms });

export const MDTP = (dispatch) => ({
    saveRecentSpm: (spm) => dispatch(saveRecentSpm(spm)),
    selectSpm: (spm) => dispatch(selectSpm(spm)),
});

// export default withRouter(connect(MSTP, MDTP)(SelectSpm));
