// src/routes/login/+page.ts
// export const actions = {
//   default: async ({ request, fetch }) => {
//     const form = await request.formData();
//     const res = await fetch('http://127.0.0.1:8000/api/token/', {
//       method: 'POST',
//       credentials: 'include', // 👈 important!
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         username: form.get('username'),
//         password: form.get('password'),
//       }),
//     });

//     if (!res.ok) {
//       return { success: false };
//     }

//     return { success: true };
//   },
// };
