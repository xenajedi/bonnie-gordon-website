import { config, fields, collection } from '@keystatic/core';

// This toggles local file system mode vs GitHub API mode dynamically
const isProduction = process.env.NODE_ENV === 'production';

export default config({
  storage: isProduction
    ? {
        kind: 'github',
        // Replace with your actual GitHub owner/repo combo
        repo: 'owner/repo-name',
      }
    : {
        kind: 'local',
      },
  collections: {
    schedule: collection({
      label: 'Schedule (Upcoming Missions)',
      slugField: 'conventionName',
      // By using a trailing asterisk, Keystatic groups each entry in a folder
      // resulting in: src/data/schedule/comic-con/index.json
      path: 'src/data/schedule/*/',
      format: { data: 'json' }, // CRITICAL: Forces JSON output (No Markdown!)
      schema: {
        conventionName: fields.slug({ 
          name: { label: 'Convention Name' } 
        }),
        dates: fields.text({ 
          label: 'Dates', 
          description: 'e.g., Oct 21-23, 2026' 
        }),
        logo: fields.image({
          label: 'Convention Logo',
          // Saves the uploaded image to the public folder for Vercel compatibility
          directory: 'public/images/conventions', 
          // The exact string that gets written into the JSON file
          publicPath: '/images/conventions/' 
        }),
        cancellationNotice: fields.checkbox({ 
          label: 'Cancellation Notice',
          description: 'Check this box if the appearance is cancelled',
          defaultValue: false
        }),
        location: fields.text({ 
          label: 'Location',
          description: 'e.g., San Diego Convention Center, CA'
        }),
        websiteLink: fields.url({
          label: 'Website Link',
          description: 'Link to convention or tickets'
        })
      }
    })
  }
});
