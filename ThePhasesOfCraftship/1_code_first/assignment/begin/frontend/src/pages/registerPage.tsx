import { Layout } from "../components/layout";
import {
  RegistrationForm,
} from "../components/registrationForm";
import type { RegistrationInput } from "../model/RegistionInput";
import { validateForm } from "../helper/userFormValidator";

export const RegisterPage = () => {

    const handleSubmitRegistrationForm = (input: RegistrationInput) => {

        const formValidationResult = validateForm(input);
        if(!formValidationResult.success) {
            // show toaster
            console.log(formValidationResult.errorMessage);
            return;
        }

        // start loading
        
        try {
        // Make API call
        // Save the user details to the cache
        // Stop the loading spinner
        // Show the toast
        // In 3 seconds, redirect to the main page
        } catch (err) {
        // If the call failed
        // Stop the spinner
        // Show the toast (for unknown error)
        }
  
    }

    return (
        <Layout>
            <RegistrationForm 
                onSubmit={(input: RegistrationInput) =>
                    handleSubmitRegistrationForm(input)
                }
            />
        </Layout>
    );
}