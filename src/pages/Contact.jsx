import React from 'react'

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const inputData = Object.fromEntries(formData.entries());

    alert(`
      Name: ${inputData.username}
      Email: ${inputData.email}
      Message: ${inputData.message}
    `);

    e.target.reset();
  }

  return (
    <section className='flex flex-col mt-10 mb-20 items-center'>
      <div className='text-4xl font-semibold my-10'>
        <h1>Contact Us</h1>
      </div>

      <form
        onSubmit={handleSubmit}   // ✅ yaha aata hai handleSubmit
        className='flex flex-col gap-10 w-100 px-10'
        autoComplete='off'
      >
        <input
          type="text"
          name="username"
          placeholder='Enter Your Name'
          className='border px-4 py-2 rounded'
        />

        <input
          type="text"
          name="email"
          placeholder='Enter Your Email'
          className='border px-4 py-2 rounded'
        />

        <textarea
          name='message'
          placeholder='Enter Your Message'
          className='border px-4 py-2 rounded'
        ></textarea>

        <button
          type='submit'
          className='text-xl px-6 py-2 border rounded-2xl text-left bg-gray-900'
        >
          Send
        </button>
      </form>
    </section>
  )
}

export default Contact
