

export const useForm = () => {

    function isValidPhone(phone: string): boolean {
        const digits = phone.replace(/[\s\-().+]/g, '')
        return /^\d{9,15}$/.test(digits)
    }

    function isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email)
    }

    async function submitForm(formData: ContactFormData) {
        if (!isValidPhone(formData.phone)) {
            throw new Error('Neplatný formát telefonu')
        }
        if (!isValidEmail(formData.email)) {
            throw new Error('Neplatná e-mailová adresa')
        }
        await $fetch('/api/form/send', {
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

        return {
            success: true,
            message: 'Form submitted successfully'
        }
    }

    return {
        submitForm,
    };
} 