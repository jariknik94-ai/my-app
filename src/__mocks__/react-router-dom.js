// src/__mocks__/react-router-dom.js

const React = require('react');

// Простые mock-компоненты БЕЗ JSX (важно для Jest)

exports.BrowserRouter = function BrowserRouter({ children }) {
  return React.createElement('div', null, children);
};

exports.Routes = function Routes({ children }) {
  return React.createElement('div', null, children);
};

exports.Route = function Route(props) {
  return props.element;
};

exports.Link = function Link({ children }) {
  return React.createElement('a', null, children);
};