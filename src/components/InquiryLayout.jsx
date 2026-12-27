import Banner from '../Banner'

export default function InquiryLayout({
  title,
  text,
  heading,
  fields,
  details,
  word,
  showMap = false,
}) {
  const inputClass =
    'mt-1 w-full border-b border-ink/15 bg-transparent py-3 font-normal outline-none transition focus:border-brand'

  const handleSubmit = (event) => {
    event.preventDefault()
    const body = [...new FormData(event.currentTarget)]
      .map(([name, value]) => `${name}: ${value}`)
      .join('\n')
    const mailto = `mailto:info@idostem.com?subject=${encodeURIComponent(
      `${title} enquiry`,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
  }

  return (
    <>
      <Banner crumb={title} word={word} title={title} text={text} />
      <div className="m-inquiry mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="font-semibold text-brand">Get in touch</p>
          <h2 className="mt-4 max-w-lg text-4xl leading-tight md:text-5xl">
            {heading}
          </h2>
          <p className="mt-5 max-w-md text-slate-600">
            Share a few details and our team will take it from there.
          </p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="border-t pt-5">
                <dt className="text-lg font-bold">{label}</dt>
                <dd className="mt-2 break-words text-slate-600">
                  {label === 'Call' ? (
                    <a href="tel:+919130918799">{value}</a>
                  ) : label === 'Email' ? (
                    <a href={`mailto:${value}`}>{value}</a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          key={title}
          onSubmit={handleSubmit}
          className="self-start rounded-[2rem] bg-mist p-8 md:p-12"
        >
          <h3 className="text-2xl">Send us a message</h3>
          <p className="mb-8 mt-2 text-sm text-slate-600">
            This opens a ready-made email draft for you to send.
          </p>
          <div className="space-y-5">
            {fields.map((field) => {
              const isLongField = /Message|experience/.test(field)
              const isOptional = field === 'School name'

              return (
                <label
                  key={field}
                  className="block text-sm font-semibold text-slate-500"
                >
                  {field}
                  {isLongField ? (
                    <textarea
                      name={field}
                      rows={4}
                      required
                      className={inputClass}
                    />
                  ) : (
                    <input
                      name={field}
                      type={
                        field === 'Email'
                          ? 'email'
                          : field === 'Phone'
                            ? 'tel'
                            : 'text'
                      }
                      required={!isOptional}
                      className={inputClass}
                    />
                  )}
                </label>
              )
            })}
          </div>
          <button className="mt-8 rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-brand">
            Send a message →
          </button>
        </form>
      </div>
      {showMap && (
        <iframe
          title="Shahada map"
          src="https://maps.google.com/maps?q=Shahada%20Nandurbar&output=embed"
          loading="lazy"
          className="mx-3 mb-5 h-[28rem] w-[calc(100%-1.5rem)] rounded-[2.5rem] grayscale md:mx-5 md:w-[calc(100%-2.5rem)]"
        />
      )}
    </>
  )
}
