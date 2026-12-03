import PropTypes from 'prop-types';

/** Shape of the object returned by the useApi hook. */
const requestShape = PropTypes.shape({
  status: PropTypes.oneOf(['loading', 'success', 'error']).isRequired,
  data: PropTypes.shape({}),
  error: PropTypes.string,
  retry: PropTypes.func.isRequired,
});

export default requestShape;
