

export const useForm = () => {

    function isValidPhone(phone: string): boolean {
        const digits = phone.replace(/[\s\-().+]/g, '')
        return /^\d{9,15}$/.test(digits)
    }

    function submitForm(formData: ContactFormData) {
        fetch('/api/form/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: formData.name,
                company: formData.company,
                phone: formData.phone,
                email: formData.email,
                message: formData.message
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
            })
            .catch((error) => {
                console.error('Error:', error);
            });

        console.log('Form submitted');
    }



    return {
        submitForm,
    };
} 