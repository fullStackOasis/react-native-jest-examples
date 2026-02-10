/**
 * @format
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import App from '../App';

describe('Tests of toggle button', () => {
  it('Render the app, check that button is displayed ', async () => {
    render(<App />);
    await screen.findByText('toggle style');
  });

  it('Initial color of "Hello World!" is white', async () => {
    render(<App />);
    const text = await screen.findByText('Hello World!');
    // Style of text is an array with the second item overriding the color.
    expect(text.props.style[1].color).toBe('white');
  });

  it('Press button, check color of "Hello World!" is yellow', async () => {
    render(<App />);
    const button = await screen.findByText('toggle style');
    fireEvent(button, 'press');
    const text = await screen.findByText('Hello World!');
    // Style of text is an array with the second item overriding the color.
    expect(text.props.style[1].color).toBe('yellow');
  });

  it('Find button and text, press button 4 times, check color of "Hello World!" is chartreuse', async () => {
    render(<App />);
    const button = await screen.findByText('toggle style');
    const text = await screen.findByText('Hello World!');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    // Style of text is an array with the second item overriding the color.
    // The new color should be yellow after button press.
    expect(text.props.style[1].color).toBe('chartreuse');
  });

  it('Find button, find text "Hello World!", press button 7 times, check color is darkviolet', async () => {
    render(<App />);
    const button = await screen.findByText('toggle style');
    const text = await screen.findByText('Hello World!');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    // Style of text is an array with the second item overriding the color.
    expect(text.props.style[1].color).toBe('darkviolet');
    // Notice that we "found" text item before pressing the button, and its
    // properties have been changed as expected, so it rendered correctly.
    // We didn't need to retrieve it after the button was pressed.
  });

  it('Find button, press button 7 times, find text "Hello World!" (different order), check color is darkviolet', async () => {
    render(<App />);
    const button = await screen.findByText('toggle style');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    fireEvent(button, 'press');
    const text = await screen.findByText('Hello World!');
    // Style of text is an array with the second item overriding the color.
    expect(text.props.style[1].color).toBe('darkviolet');
  });

});
