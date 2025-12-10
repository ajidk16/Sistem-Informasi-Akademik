import { FieldConfig } from '@/components/shared/input-generator';

export const pendidikanPT = (): FieldConfig[] => {
    //   const asalPerguruanTinggi =
    //     useAsalPeguruanTinggi({ filters: { biodata_id: 5012 } })?.data?.data || [];

    return [
        {
            name: 'asal_perguruan_tinggi',
            label: 'Asal Perguruan Tinggi',
            placeholder: 'Masukkan asal perguruan tinggi',
            type: 'combobox',
            required: true,
            //   options: asalPerguruanTinggi?.map((item) => ({
            //     label: item.name,
            //     value: item.id.toString(),
            //   })),
        },
        {
            name: 'program_studi',
            label: 'Program Studi Asal',
            placeholder: 'Masukkan program studi',
            type: 'combobox',
            required: true,
            endpoint: route('filter.prodi').toString(),
            searchKey: 'q',
            delay: 300,
        },
        {
            name: 'tahun_lulus_pt_asal',
            label: 'Tahun Lulus PT Asal',
            placeholder: 'Masukkan tahun lulus',
            type: 'text',
            required: true,
        },
        {
            name: 'no_sk_pindahan',
            label: 'No. SK Pindahan',
            placeholder: 'Masukkan No. SK Pindahan',
            type: 'text',
            required: true,
        },
        {
            name: 'tanggal_sk_pindahan',
            label: 'Tanggal SK Pindahan',
            placeholder: 'Masukkan Tanggal SK Pindahan',
            type: 'datetime',
            required: true,
        },
        {
            name: 'ipk',
            label: 'IPK Asal PT',
            placeholder: 'Masukkan IPK',
            type: 'text',
            required: true,
        },
        {
            name: 'transfer_sk',
            label: 'No. SK Transfer',
            placeholder: 'Masukkan No. SK Transfer',
            type: 'text',
            required: true,
        },
    ];
};
