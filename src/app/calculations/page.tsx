'use client';
import { useState } from 'react';
import { saveRecentSpm, selectSpm } from '../../actions/actions';

import '../../../styles/Calculations.css';

// Calculations.propTypes = {
//     recentSpms: arrayOf(number),
//     saveRecentSpm: func,
//     history: shape({
//         push: func,
//     }),
//     selectSpm: func,
// };

export default function Calculations(props) {
    const [heightFeet, setHeightFeet] = useState('');
    const [heightInch, setHeightInch] = useState('');
    const [mpmMinute, setMpmMinute] = useState('');
    const [mpmSecond, setMpmSecond] = useState('');
    const [mphSpeed, setMphSpeed] = useState('');

    const [manual, setManual] = useState(0);
    const [result, setResult] = useState(0);

    const [manualVisibility, setManualVisibility] = useState('hide');
    const [estimateVisibility, setEstimateVisibility] = useState('show');
    const [manualButton, setManualButton] = useState('');
    const [estimateButton, setEstimateButton] = useState('focused');

    const [toggleGetButton, setToggleGetButton] = useState('show');
    const [toggleResult, setToggleResult] = useState('hide');

    const [minuteMileVisibility, setMinuteMileVisibility] = useState('show');
    const [mileHourVisibility, setMileHourVisibility] = useState('hide');
    const [minuteMileButton, setMinuteMileButton] = useState('focused');
    const [mileHourButton, setMileHourButton] = useState('');

    const submitSpm = () => {
        const { recentSpms, history, selectSpm } = props;
        selectSpm(result);
        if (!recentSpms.includes(result)) {
            props.saveRecentSpm(result);
        }
        history.push('/select-genre');
    };

    const calculateManual = (event) => {
        event.preventDefault();
        const result = manual * 4;
        setResult(result);
    };

    const calculateMinutePerMile = (event) => {
        event.preventDefault();
        const paceInDecimal = parseInt(mpmMinute, 10) + parseInt(mpmSecond, 10) / 60;

        setStepPerMinute(paceInDecimal);
    };

    const calculateMilePerHour = (event) => {
        event.preventDefault();
        const paceInMPM = 60 / parseInt(mphSpeed, 10);

        setStepPerMinute(paceInMPM);
    };

    const setStepPerMinute = (pace) => {
        const heightInInches = parseInt(heightFeet, 10) * 12 + parseInt(heightInch, 10);
        const stepPerMile = 1084 + (143.6 * pace - 13.5 * heightInInches);

        const result = Math.round(stepPerMile / pace);
        setResult(result);
    };

    const toggleManualEstimate = (event) => {
        if (event.target.name === 'manual') {
            setManualVisibility('show');
            setEstimateVisibility('hide');
            setManualButton('focused');
            setEstimateButton('');
        } else {
            setManualVisibility('hide');
            setEstimateVisibility('show');
            setManualButton('');
            setEstimateButton('focused');
        }
    };

    const toggleMeasurement = (event) => {
        if (event.target.value === 'minuteMile') {
            setMinuteMileVisibility('show');
            setMileHourVisibility('hide');
            setMinuteMileButton('focused');
            setMileHourButton('');
        } else {
            setMinuteMileVisibility('hide');
            setMileHourVisibility('show');
            setMinuteMileButton('');
            setMileHourButton('focused');
        }
    };

    const showResult = () => {
        setToggleResult('show');
        setToggleGetButton('hide');
    };

    const handleBackButton = (event) => {
        event.preventDefault();
        const { history } = props;
        history.push('/select-spm');
    };

    return (
        <>
            <div className="Calculations">
                <button name="estimate" className={`estimate-tab ${estimateButton}`} onClick={toggleManualEstimate}>
                    Estimate
                </button>
                <button name="manual" className={`manual-tab ${manualButton}`} onClick={toggleManualEstimate}>
                    Manual
                </button>
                {/*MANUAL CALCULATION*/}
                <article className={`manual ${manualVisibility}`}>
                    <h4 className="instructions">
                        Manual calculation is most accurate and takes less than a minute to do
                    </h4>
                    <ol>
                        <li>Choose your favorite leg.</li>
                        <li>Start walking or running at a comfortable pace.</li>
                        <li>Count how many times you land on your chosen leg for 30 seconds</li>
                        <li>Enter that number below!</li>
                    </ol>
                    <form className="manual-input-form" onSubmit={calculateManual}>
                        <input
                            name="manual"
                            type="number"
                            className="manual-input"
                            onChange={(e) => setManual(+e.target.value)}
                            value={manual}
                        />
                        <div className="button-wrapper">
                            <button onClick={handleBackButton} className={`buttons back-buttons ${toggleGetButton}`}>
                                Cancel
                            </button>
                            <button
                                disabled={!manual}
                                className={`manual-button buttons ${toggleGetButton}`}
                                onClick={showResult}
                            >
                                Get my SPM
                            </button>
                        </div>
                    </form>
                </article>

                {/* Height/Speed */}

                <article className={`estimate ${estimateVisibility}`}>
                    <h4 className="instructions">Enter your height and speed to estimate your SPM</h4>
                    <h4 className="disclaimer">(Manual calculation is more accurate)</h4>
                    <div className="bottom-half-wrapper">
                        <div className="height-wrapper">
                            <h3 className="input-headers">Height</h3>
                            <form className="height">
                                <h4>{`Feet`}</h4>
                                <h4>{`Inches`}</h4>
                                <input
                                    name="heightFeet"
                                    type="number"
                                    onChange={(e) => setHeightFeet(e.target.value)}
                                    value={heightFeet}
                                    placeholder="Ft."
                                />
                                <input
                                    name="heightInch"
                                    type="number"
                                    onChange={(e) => setHeightInch(e.target.value)}
                                    value={heightInch}
                                    placeholder="In."
                                />
                            </form>
                        </div>
                        <div className="speed-wrapper">
                            <div className="speed-header">
                                <h3>Speed</h3>
                                <select className="speed-units" onChange={toggleMeasurement}>
                                    <option value="minuteMile">Minutes per Mile</option>
                                    <option>Miles per Hour</option>
                                </select>
                            </div>
                            <div className="speeds">
                                <form
                                    className={`mile-minute-box ${minuteMileVisibility}`}
                                    onSubmit={calculateMinutePerMile}
                                >
                                    <input
                                        name="mpmMinute"
                                        type="number"
                                        onChange={(e) => setMpmMinute(e.target.value)}
                                        value={mpmMinute}
                                        placeholder="Min"
                                    />
                                    <h2 className="colon">:</h2>
                                    <input
                                        name="mpmSecond"
                                        type="number"
                                        onChange={(e) => setMpmSecond(e.target.value)}
                                        value={mpmSecond}
                                        placeholder="Sec"
                                    />
                                    <div className="button-wrapper">
                                        <button
                                            onClick={handleBackButton}
                                            className={`buttons back-buttons ${toggleGetButton}`}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            disabled={!mpmSecond || !mpmMinute || !heightFeet || !heightInch}
                                            className={`buttons ${toggleGetButton}`}
                                            onClick={showResult}
                                        >
                                            Get my SPM
                                        </button>
                                    </div>
                                </form>
                                <form className={`mile-hour-box ${mileHourVisibility}`} onSubmit={calculateMilePerHour}>
                                    <input
                                        name="mphSpeed"
                                        type="number"
                                        onChange={(e) => setMphSpeed(e.target.value)}
                                        value={mphSpeed}
                                        placeholder="MPH"
                                    />
                                    <div className="button-wrapper">
                                        <button
                                            onClick={handleBackButton}
                                            className={`buttons back-buttons ${toggleGetButton}`}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            disabled={!mphSpeed || !heightFeet || !heightInch}
                                            className={`buttons ${toggleGetButton}`}
                                            onClick={showResult}
                                        >
                                            Get my SPM
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </article>
            </div>

            {/* RESULT AND SUBMIT BUTTON */}

            <article className={`result button-wrapper ${toggleResult}`}>
                <div>
                    <h2>Your SPM is:</h2>
                    <h1>{`${result} SPM`}</h1>
                </div>
                <button className="buttons" onClick={submitSpm}>
                    Save and Go
                </button>
            </article>
        </>
    );
}

export const MSTP = ({ recentSpms }) => ({ recentSpms });

export const MDTP = (dispatch) => ({
    saveRecentSpm: (spm) => dispatch(saveRecentSpm(spm)),
    selectSpm: (spm) => dispatch(selectSpm(spm)),
});

// export default withRouter(connect(MSTP, MDTP)(Calculations));
