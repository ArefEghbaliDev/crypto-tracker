# Crypto Tracker

## Requirements
1. Node 20 or above
2. pnpm ``` npm i -g pnpm```
3. Docker if you want to use the docker approach


## Install

### Recommended
The docker image is availabe to use for this project, I recommened that you use this approach.

``` docker compose up -d```

### Manual
```
cd crypto-tracker
pnpm install
pnpm run dev // to test the app without pwa
-------------------------------------------
pnpm run build
pnpm run start // to test pwa and offline mode

```

# Packages Used
1. Shadcn
2. Tanstack Query
3. Tanstack Table
4. Tailwindcss
5. zod

# Description
I used tanstack-query to fetch crypto data and also to handle refetch and other states like loading and errors.
I made a wrapper around the useQuery hook to add pagination support.
The favorites are stored in localStorage as requested but the toggle returns the favorites for that page because to get the all the favorites from all pages will require backend support, also pagination doesn't have totalPages because the api doesn't return it.

The code and project structure is straightforward and easy to understand.

for the sparkline chart in the table I used pure svg to implement it instead of Recharts or Echart packages because I don't think one small chart is worth adding a big package to the project.
