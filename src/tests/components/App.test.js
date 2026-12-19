/* eslint-disable */
import React from 'react';
import { App } from '../../components/App';
import { shallow } from 'enzyme';

it('should match the snapshot', () => {
    const wrapper = shallow(<App />);

    expect(wrapper).toMatchSnapshot();
});
