import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AtomButton from "./latihan/atoms/AtomButton.jsx";
import AtomInput from "./latihan/atoms/AtomInput.jsx";
import AtomLabel from "./latihan/atoms/AtomLabel.jsx";
import AtomCard from "./latihan/atoms/AtomCard.jsx";
import MoleculeFormField from "./latihan/molecules/MoleculeFormField.jsx";
import OrganismLoginPanel from "./latihan/organisms/OrganismLoginPanel.jsx";
import TemplateCenter from "./latihan/templates/TemplateCenter.jsx";
import PageLogin from "./latihan/pages/PageLogin.jsx";
import PageRegister from "./latihan/pages/PageRegister.jsx";
import PageDashboard from "./latihan/pages/PageDashboard.jsx";
import MainLayout from './components/Layouts/MainLayout.jsx';
//import Parent from "./latihan/Parent.jsx";
//import { CounterContextProvider } from "./context/themeContext.jsx";
import { ThemeContextProvider } from './context/ThemeContext.jsx';
import { AuthContextProvider } from './context/authContext.jsx';
import Form from "./latihan/Form.jsx";


//import Exercise from './latihan/Exercise.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
      <ThemeContextProvider>
          <App />
      </ThemeContextProvider>
    </AuthContextProvider>
  </StrictMode>
)

{/* <CounterContextProvider>
     <Parent />
    </CounterContextProvider */}

{/* <ThemeContextProvider>
       <App />
    </ThemeContextProvider> */}