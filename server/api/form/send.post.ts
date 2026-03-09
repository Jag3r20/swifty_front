import nodemailer from 'nodemailer'
import { S } from 'vue-router/dist/router-CWoNjPRp.mjs'

export default defineEventHandler(async (event) => {
  // handle POST requests for the `api/form/send` endpoint

    if (event.req.method === 'POST') {
        return readBody(event).then(async (body: ContactFormData) => {
            // Here you would typically process the form data, e.g., save it to a database or send an email

            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_SERVER,
                port: Number(process.env.SMTP_PORT),
                secure: false,
                auth: {
                    user: process.env.SMTP_USERNAME,
                    pass: process.env.SMTP_PASSWORD,
                },
            })

              await transporter.sendMail({
                    from: process.env.SMTP_FROM_EMAIL,
                    to: process.env.SMTP_TO,
                    subject: `Nová poptávka od ${body.name}`,
                    text: body.message,
                })
            
            return { success: true, message: 'Form data received successfully' }
        }).catch((error) => {
            console.error('Error processing form data:', error)
            return { success: false, message: 'Error processing form data' }
        })
    }

})
