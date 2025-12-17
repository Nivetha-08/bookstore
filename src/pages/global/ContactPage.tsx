import React from 'react'
import ContactHero from '../../components/contact/ContactHero'
import ContactForm from '../../components/contact/ContactForm'
import Map from '../../components/contact/Map'

const ContactPage = () => {
  return (
    <>
        <ContactHero />
        <ContactForm />
        <Map />
    </>
  )
}

export default React.memo(ContactPage)