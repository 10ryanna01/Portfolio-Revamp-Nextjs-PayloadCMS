# 💻 A Portfolio Timeline Built in Payload CMS & NextJs 🎉

<img src="https://github.com/10ryanna01/Portfolio-Revamp-Nextjs-PayloadCMS/blob/master/readme-screenshot-site.jpg?raw=true" alt="Lighthouse score"  width="50%" />

## ✨ Deployed on Vercel [Try It Out @ Live Link](https://nextjs-frontend-dev-timeline.vercel.app) ✨

## ⚡ Lighthouse score

 <img src="https://github.com/10ryanna01/Portfolio-Revamp-Nextjs-PayloadCMS/blob/master/readme-screenshot-lighthouse.jpg?raw=true" alt="Lighthouse score"  width="50%"  />

### 📋 List of features

- Add Jobs and experience to job card components with Payload CMS.
- Sort & Filter through job card data entries by date or location.
- Skill & Experience data slots allow for rich text formatting and linking out to external resources.
- Fully responsive & keyboard accessible UI with darkmode toggler.
- Optimized for performance and accessibility with Lighthouse best practices.

### 📦 Project Structure Snapshot

- Payload CMS used for managing portfolio timeline data.
- Backend powered by Payload CMS with a MongoDB database.
- Frontend built with Next.js and styled using Tailwind CSS and BEM SCSS for more intricate styling and component theming.

### 💻 Super Simple Setup 💾

```shell
pnpm  install
# or
pnpm i
```

#### 📀 run it to preview locally

```shell
pnpm run dev
```

### 🛠️ Build & Deployment

To build the project for production, run:

```shell
pnpm run build
```

To start the production server locally, run:

```shell
pnpm start
```

### ⚡ Notes

- Ensure MongoDB is running and properly configured in your environment variables.
- The project uses Payload CMS for backend management, so make sure to access the admin panel to manage content.
- For deployment on Vercel, ensure that all necessary environment variables are set in the Vercel dashboard.
- Remember to run `pnpm run build` before deploying to ensure the latest changes are included in the production build.
- Check the Vercel deployment logs for any errors related to environment variables or build steps.
- Make sure to keep your Payload CMS and MongoDB dependencies up to date to avoid compatibility issues.

### Todos & Future Improvements 🧑‍🏭

- Split components into smaller reusable pieces for better maintainability.
- Improve error handling and user feedback for better UX.
- Implement dark mode persistence across sessions for improved user experience.
- Add support for multiple languages and localization for a wider audience.
- Add automated tests for critical components and backend functionality.
