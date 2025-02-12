export const Stations = {
  slug: 'stations',
  admin: {
    useAsTitle: 'stationName',
  },
  hooks: {
    beforeChange: [
      /* @ts-ignore */
      ({ data, operation, originalDoc }) => {
        // When creating a new station, generate a unique stationId
        if (operation === 'create') {
          data.stationId = `STN-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
          console.log('Generated stationId:', data.stationId)
        }
        // When updating, ignore any user-supplied changes to stationId by restoring the original value.
        if (operation === 'update' && originalDoc?.stationId) {
          data.stationId = originalDoc.stationId
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'stationId',
      type: 'text',
      required: true,
      unique: true,
      label: 'Station ID',
      admin: {
        hidden: true,
      },
    },
    {
      name: 'stationName',
      type: 'text',
      required: true,
      label: 'Station name',
    },
    {
      name: 'metadata',
      type: 'group',
      label: 'Station Metadata',
      fields: [
        {
          name: 'module',
          type: 'relationship',
          relationTo: 'modules',
          required: true,
          label: 'Module',
        },
        {
          name: 'instructions',
          type: 'group',
          label: 'Instructions',
          fields: [
            { name: 'whereYouAre', type: 'textarea', label: 'Where You Are', required: true },
            {
              name: 'whoThePatientIs',
              type: 'textarea',
              label: 'Who The Patient Is',
              required: true,
            },
            { name: 'additionalInformation', type: 'textarea', label: 'Additional Information' },
            { name: 'specialNote', type: 'textarea', label: 'Special Note' },
            { name: 'whatYouMustDo', type: 'textarea', label: 'What You Must Do', required: true },
          ],
        },
        {
          name: 'diagnosis',
          type: 'text',
          required: true,
          label: 'Diagnosis',
        },
        {
          name: 'knowledge',
          type: 'textarea',
          required: true,
          label: 'Relevant knowledge',
        },
        {
          name: 'findings',
          type: 'upload',
          required: false,
          relationTo: 'media',
          label: 'Relevant findings e.g. lab results and images',
        },
        {
          name: 'weighting', // ✅ Changed from 'Weighting' to 'weighting'
          type: 'group',
          label: 'Weighting',
          fields: [
            { name: 'ips', type: 'number', min: 0, max: 1, label: 'IPS' },
            { name: 'management', type: 'number', min: 0, max: 1, label: 'Management' },
            { name: 'dataGathering', type: 'number', min: 0, max: 1, label: 'Data Gathering' },
          ],
        },
        {
          name: 'assessmentCriteria',
          type: 'group',
          label: 'Unique Assessment Criteria',
          fields: [
            {
              name: 'ips',
              type: 'array',
              label: 'IPS Criteria',
              minRows: 0,
              maxRows: 10,
              fields: [{ name: 'criterion', type: 'text', label: 'Criterion' }],
            },
            {
              name: 'dataGathering',
              type: 'array',
              label: 'Data Gathering Criteria',
              minRows: 0,
              maxRows: 10,
              fields: [{ name: 'criterion', type: 'text', label: 'Criterion' }],
            },
            {
              name: 'management',
              type: 'array',
              label: 'Management Criteria',
              minRows: 0,
              maxRows: 10,
              fields: [{ name: 'criterion', type: 'text', label: 'Criterion' }],
            },
          ],
        },
      ],
    },
    /* breakpoint */
    {
      name: 'simulationData',
      label: 'Simulation Data',
      type: 'group',
      fields: [
        {
          name: 'patientScript',
          type: 'textarea',
          label: 'Patient Script',
          required: true,
        },
        {
          name: 'ideas',
          type: 'textarea',
          label: 'Patient ideas',
          required: false,
        },
        {
          name: 'concerns',
          type: 'textarea',
          label: 'Patient concerns',
          required: false,
        },
        {
          name: 'expectations',
          type: 'textarea',
          label: 'Patient expectations',
          required: false,
        },
        {
          name: 'keyInformation',
          type: 'textarea',
          label: 'Key Information about situation/station',
          required: true,
        },
      ],
    },
  ],
}
