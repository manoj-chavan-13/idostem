import InquiryLayout from '../components/InquiryLayout'

const details = [
  ['Call', '+91 91309 18799'],
  ['Email', 'info@idostem.com'],
  [
    'Office',
    '218 Near Shree Swami Samarth Mandir, Nandarkheda, Shahada 425422',
  ],
  ['Areas we serve', 'Dhule, Shahada, Shirpur, Nandurbar, Jalgaon and Parola'],
]

export default function ContactPage() {
  return (
    <InquiryLayout
      title="Contact"
      word="Contact"
      text="We are ready to answer your questions."
      heading="We are ready to answer your questions"
      fields={['Full name', 'School name', 'Phone', 'Subject', 'Message']}
      details={details}
      showMap
    />
  )
}
