import React from 'react';
import ReactDOM from 'react-dom/client';
import Formulaire from './Formulaire';
import Produits from "./Produits";



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<React.StrictMode>
    <Produits />
    <Formulaire />
</React.StrictMode>
);
