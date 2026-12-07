import React, { ReactDOM } from './lb/react';
import App from './App';
import { matchPhoneSize } from './guide/hooks';

import './colors.css';
import './index.css';

matchPhoneSize();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<App />);
