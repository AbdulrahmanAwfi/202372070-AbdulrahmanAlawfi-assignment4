# Technical documentation

Abdulrahman Alawfi | 202372070 | Assignment 4

## project overview

In this assignment, i continued working on my personal portfolio from assignment 3 and converted it to React. The website introduces me, shows my projects, skills, and certificates, and lets the visitor check the current weather in my hometown, Madinah.

I used React and JSX for the components, CSS for the design, and Vite to run and build the project. The portfolio runs in the visitor's browser. The project and certificate data are stored in the source code, while the current weather is requested from Open-Meteo when the visitor presses a button.

## project files

| File or folder | What i used it for |
|---|---|
| `index.html` | Contains the `<main>` element where React displays the website. It also loads the stylesheet, fonts, and `src/main.jsx`. |
| `src/main.jsx` | Starts React by calling `createRoot()` on the `<main>` element and rendering `<App />` inside it. |
| `src/App.jsx` | Controls the welcome screen, theme, weather request, hidden message, and the order of the sections. |
| `src/Sections.jsx` | Contains the navigation, about, projects, skills, certificates, and contact components. It also contains the arrays used to fill the cards. |
| `src/weather.js` | Builds the Open-Meteo request and converts the response into a readable weather description. |
| `public/css/styles.css` | Controls the colors, fonts, cards, buttons, image sizes, and mobile layout. |
| `public/assets/images/` | Contains my profile picture and the `certificates/` folder. |
| `package.json` and `package-lock.json` | Define the npm commands and record the dependencies needed to run the project. |
| `vite.config.js` | Enables the React plugin and sets the base path used in the production build. |

## welcome screen and navigation

When the website opens, `showWelcome` starts as `true`, so `App()` displays the welcome screen first. I used `Intl.DateTimeFormat` to show the date and time according to the visitor's device. This is separate from the weather request, which uses Madinah's location.

Pressing **Enter portfolio** changes `showWelcome` to `false`. React then displays the portfolio on the same page. Refreshing the browser shows the welcome screen again.

The navigation has five buttons: About Me, Projects, Skills, Certificates, and Contact. Each button passes its section ID to `goTo()`. For example, pressing **Skills** calls `goTo("skills")`, finds the element with `id="skills"`, and scrolls to it using `scrollIntoView()`. The scrolling is smooth unless the visitor has enabled reduced motion on their device.

## state management

I used different ways of storing values depending on when the value needs to update the screen and whether it should survive a refresh.

| Value | Where it is stored | What it controls |
|---|---|---|
| `showWelcome` | `useState` in `App` | Whether the visitor sees the welcome screen or the portfolio. |
| `weatherDescription` | `useState` in `App` | The text in the weather section. It starts as `Press the button`. |
| `secretMessage` | `useState` in `App` | The message displayed at the bottom of the portfolio. |
| `weatherIsLoaded` | `useRef` in `App` | A flag used when checking whether to unlock the hidden message. Updating the flag itself does not require a screen update. |
| `showImage` | `useState` in each `CertificateCard` | Whether that particular certificate picture is visible. |
| `theme` | `localStorage` and the body's `data-theme` attribute | Saves the visitor's theme preference and tells CSS which colors and icon to use. |

The theme is the only one of these values saved between visits. After a refresh, the visitor enters the portfolio again, the certificates start closed, and the weather needs to be loaded again.

## light and dark mode

When `App` first opens, `useLayoutEffect()` reads `theme` from `localStorage` and applies it to `document.body.dataset.theme`. If this is the visitor's first visit, the default is `light`.

The `toggleTheme()` function runs when the visitor presses the theme button. It reads the current theme, switches to the other one, saves the new value in `localStorage`, and calls `showSecretElement()` to check the hidden message again.

I used CSS variables for the page background, cards, text, borders, and buttons. The rule `body[data-theme="dark"]` changes these values for dark mode. The same attribute controls the icon: a moon appears in light mode and a sun appears in dark mode.

## projects, skills, and certificates

I stored the content in three arrays in `src/Sections.jsx`. Each section uses `.map()` to display the entries. This means i can add another project or certificate by adding an object to its array.

| Array | Fields | How it is displayed |
|---|---|---|
| `projects` | `title`, `description`, `skillsLearnt`, `from`, `to` | One card per project, with the skills learnt and dates below the description. |
| `skillGroups` | `title`, `skills` | One card for hard skills and one for soft skills. Each skill appears as a tag. |
| `certificates` | `title`, `issuer`, `image`, `url`, `skillsLearnt`, `from`, `to` | One card per certificate, with its issuer, details, and available buttons. |

The four projects currently listed are the Star Game, 16-bit Pipelined Processor, Building Reports Website, and Deep Learning Model. Their descriptions and technologies belong to those individual projects. The portfolio itself uses React and Vite.

I reused `CardDetails()` in both the project and certificate cards. It joins the skills with commas and displays the dates as `from – to`. If only one date is provided, it displays that date on its own. If both the skills and dates are empty, the details block is hidden.

## certificate pictures and contact links

Each `CertificateCard()` has its own `showImage` value. Pressing **Show certificate** displays its picture and changes the button text to **Hide certificate**. Opening one certificate leaves the other card as it was. The preview is limited to 320 pixels in height, and clicking it opens the original image in a new tab so the visitor can read it clearly.

For example, this is how the Agentic AI certificate image is connected:

- File in the project: `public/assets/images/certificates/agentic_ai.jpg`
- Value in the certificate object: `image: "assets/images/certificates/agentic_ai.jpg"`

Vite serves the contents of `public/` from the site's base path, so the `image` value starts with `assets/`. The filename and extension must match the actual file. A certificate can also have a `url` for verification. The **View credential** link appears only when that field has a value.

My profile picture also opens at full size when pressed. In the contact section, GitHub and LinkedIn open in a new tab, and the email uses `mailto:` to open the visitor's configured email app with my address filled in.

## weather API integration

I used the public Open-Meteo API to get the current weather in Madinah. The browser sends the request directly when **Refresh Weather** is pressed. The request used in this project does not require an API key or the visitor's location.

| Request setting | Value |
|---|---|
| Endpoint | `https://api.open-meteo.com/v1/forecast` |
| Latitude and longitude | `24.4686`, `39.6142` |
| Time zone | `Asia/Riyadh` |
| Current measurements | Temperature, relative humidity, apparent temperature, weather code, and wind speed |
| Units | Degrees Celsius, humidity percentage, and kilometers per hour |

Three functions handle the request:

1. `loadWeather()` in `App.jsx` runs when the button is pressed and calls `getWeatherResponse()`.
2. `getWeatherResponse()` in `weather.js` uses `URLSearchParams` to build the query and returns the result of `fetch()`.
3. After checking `response.ok` and reading the JSON, `loadWeather()` passes `data.current` to `describeWeather()`. This function converts the weather code into text and formats the measurements. For example, code `0` becomes `Clear sky`. An unlisted code uses `Current conditions`.

The final description is saved in `weatherDescription`, which updates the weather section. If the request or response processing fails, the visitor sees `Weather could not be loaded.` and the error details are written to the browser console.

## hidden message logic

I placed the hidden message below Contact. The condition used by `showSecretElement()` is:

```js
weatherIsLoaded.current && document.body.dataset.theme === "dark"
```

The visitor can unlock the message in either order. They can switch to dark mode and then load the weather, or load the weather first and then switch to dark mode. Switching back to light mode displays the original message again.

One detail of the current implementation is that the error handler only updates the weather text. If the message was already unlocked and a later refresh fails, the previous message can stay visible. An unsuccessful HTTP status clears the weather flag, but the message itself is recalculated only when `showSecretElement()` is called again.

## responsive design and accessibility

I used CSS Grid for the page layout and cards, and Flexbox for the navigation buttons, skill tags, and certificate actions. The projects and certificates use two columns on larger screens and one column at widths of 600 pixels or less. The navigation buttons wrap when they need more space.

I limited the profile picture width with `clamp(80px, 15vw, 144px)` so it scales between 80 and 144 pixels. At widths of 400 pixels or less, the picture and biography are stacked. I used Bricolage Grotesque for headings and DM Sans for the main text, with fallback fonts if the external fonts do not load.

The icon-only theme button has an accessible label, and the buttons and links have a visible keyboard focus outline. Each certificate button uses `aria-expanded` to indicate whether its picture is open. The hidden message uses `aria-live="polite"` so a screen reader can announce a change.

## running and building the website

With Node.js 22.12 or newer installed, open a terminal in the folder containing `package.json` and run:

```sh
npm ci
npm run dev
```

`npm ci` installs the dependencies recorded in the lock file. `npm run dev` starts the Vite development server. Open the local URL printed in the terminal.

To build and preview the production version, run:

```sh
npm run build
npm run preview
```

The build creates `dist/`, which contains the HTML, compiled JavaScript, stylesheet, and public assets. I used `base: "./"` in `vite.config.js` so the generated asset links also work when the site is hosted under a project folder. To deploy the website, upload the contents of `dist/` to a static host. After editing the source or adding certificate pictures, build it again before uploading.

## how to verify the main features

| What to check | How to check it | Expected result |
|---|---|---|
| Welcome screen | Open the site and press Enter portfolio. | The welcome screen shows the local date and time, then the portfolio opens. |
| Navigation | Press Skills, Certificates, or Contact. | The page scrolls to the selected section. |
| Theme persistence | Switch to dark mode and refresh. | The welcome screen uses the saved dark theme, and the sun icon appears after entering. |
| Weather and hidden message | Start in light mode, press Refresh Weather, wait for the readings, then switch to dark mode. | The Madinah weather appears first, then the message below Contact unlocks. |
| Certificate pictures | Open one certificate, press its picture, and then hide the preview. | The original opens in a new tab, and the other certificate keeps its own state. |
| Mobile layout | View the page at a width of 390 pixels. | The cards use one column, the profile picture stays small, and the navigation wraps. |
| Weather error handling | Open the portfolio, set the browser network to offline, and press Refresh Weather. | The weather section displays `Weather could not be loaded.` |

## Presentation

no ai were used in the making of the presentation