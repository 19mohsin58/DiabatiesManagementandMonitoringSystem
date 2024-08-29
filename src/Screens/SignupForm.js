import React, { useRef, useState } from "react";
import { Autocomplete, Box, InputAdornment, TextField, Typography } from "@mui/material";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CountryList from 'country-list-with-dial-code-and-flag'
import LanguageIcon from '@mui/icons-material/Language';
import Flag from 'react-world-flags';
import Slider from "../Components/Slider";
import { Link } from "react-router-dom";
import { CheckBox, KeyboardArrowRight } from "@mui/icons-material";
import CircleIcon from '@mui/icons-material/Circle';
const countries = CountryList.getAll().flatMap(item => item.data)

const languages_list = [
    { name: "Afrikaans", code: "af" },
    { name: "Albanian - shqip", code: "sq" },
    { name: "Amharic - አማርኛ", code: "am" },
    { name: "Arabic - العربية", code: "ar" },
    { name: "Aragonese - aragonés", code: "an" },
    { name: "Armenian - հայերեն", code: "hy" },
    { name: "Asturian - asturianu", code: "ast" },
    { name: "Azerbaijani - azərbaycan dili", code: "az" },
    { name: "Basque - euskara", code: "eu" },
    { name: "Belarusian - беларуская", code: "be" },
    { name: "Bengali - বাংলা", code: "bn" },
    { name: "Bosnian - bosanski", code: "bs" },
    { name: "Breton - brezhoneg", code: "br" },
    { name: "Bulgarian - български", code: "bg" },
    { name: "Catalan - català", code: "ca" },
    { name: "Central Kurdish - کوردی (دەستنوسی عەرەبی)", code: "ckb" },
    { name: "Chinese - 中文", code: "zh" },
    { name: "Chinese (Hong Kong) - 中文（香港）", code: "zh-HK" },
    { name: "Chinese (Simplified) - 中文（简体）", code: "zh-CN" },
    { name: "Chinese (Traditional) - 中文（繁體）", code: "zh-TW" },
    { name: "Corsican", code: "co" },
    { name: "Croatian - hrvatski", code: "hr" },
    { name: "Czech - čeština", code: "cs" },
    { name: "Danish - dansk", code: "da" },
    { name: "Dutch - Nederlands", code: "nl" },
    { name: "English", code: "en" },
    { name: "English (Australia)", code: "en-AU" },
    { name: "English (Canada)", code: "en-CA" },
    { name: "English (India)", code: "en-IN" },
    { name: "English (New Zealand)", code: "en-NZ" },
    { name: "English (South Africa)", code: "en-ZA" },
    { name: "English (United Kingdom)", code: "en-GB" },
    { name: "English (United States)", code: "en-US" },
    { name: "Esperanto - esperanto", code: "eo" },
    { name: "Estonian - eesti", code: "et" },
    { name: "Faroese - føroyskt", code: "fo" },
    { name: "Filipino", code: "fil" },
    { name: "Finnish - suomi", code: "fi" },
    { name: "French - français", code: "fr" },
    { name: "French (Canada) - français (Canada)", code: "fr-CA" },
    { name: "French (France) - français (France)", code: "fr-FR" },
    { name: "French (Switzerland) - français (Suisse)", code: "fr-CH" },
    { name: "Galician - galego", code: "gl" },
    { name: "Georgian - ქართული", code: "ka" },
    { name: "German - Deutsch", code: "de" },
    { name: "German (Austria) - Deutsch (Österreich)", code: "de-AT" },
    { name: "German (Germany) - Deutsch (Deutschland)", code: "de-DE" },
    { name: "German (Liechtenstein) - Deutsch (Liechtenstein)", code: "de-LI" },
    { name: "German (Switzerland) - Deutsch (Schweiz)", code: "de-CH" },
    { name: "Greek - Ελληνικά", code: "el" },
    { name: "Guarani", code: "gn" },
    { name: "Gujarati - ગુજરાતી", code: "gu" },
    { name: "Hausa", code: "ha" },
    { name: "Hawaiian - ʻŌlelo Hawaiʻi", code: "haw" },
    { name: "Hebrew - עברית", code: "he" },
    { name: "Hindi - हिन्दी", code: "hi" },
    { name: "Hungarian - magyar", code: "hu" },
    { name: "Icelandic - íslenska", code: "is" },
    { name: "Indonesian - Indonesia", code: "id" },
    { name: "Interlingua", code: "ia" },
    { name: "Irish - Gaeilge", code: "ga" },
    { name: "Italian - italiano", code: "it" },
    { name: "Italian (Italy) - italiano (Italia)", code: "it-IT" },
    { name: "Italian (Switzerland) - italiano (Svizzera)", code: "it-CH" },
    { name: "Japanese - 日本語", code: "ja" },
    { name: "Kannada - ಕನ್ನಡ", code: "kn" },
    { name: "Kazakh - қазақ тілі", code: "kk" },
    { name: "Khmer - ខ្មែរ", code: "km" },
    { name: "Korean - 한국어", code: "ko" },
    { name: "Kurdish - Kurdî", code: "ku" },
    { name: "Kyrgyz - кыргызча", code: "ky" },
    { name: "Lao - ລາວ", code: "lo" },
    { name: "Latin", code: "la" },
    { name: "Latvian - latviešu", code: "lv" },
    { name: "Lingala - lingála", code: "ln" },
    { name: "Lithuanian - lietuvių", code: "lt" },
    { name: "Macedonian - македонски", code: "mk" },
    { name: "Malay - Bahasa Melayu", code: "ms" },
    { name: "Malayalam - മലയാളം", code: "ml" },
    { name: "Maltese - Malti", code: "mt" },
    { name: "Marathi - मराठी", code: "mr" },
    { name: "Mongolian - монгол", code: "mn" },
    { name: "Nepali - नेपाली", code: "ne" },
    { name: "Norwegian - norsk", code: "no" },
    { name: "Norwegian Bokmål - norsk bokmål", code: "nb" },
    { name: "Norwegian Nynorsk - nynorsk", code: "nn" },
    { name: "Occitan", code: "oc" },
    { name: "Oriya - ଓଡ଼ିଆ", code: "or" },
    { name: "Oromo - Oromoo", code: "om" },
    { name: "Pashto - پښتو", code: "ps" },
    { name: "Persian - فارسی", code: "fa" },
    { name: "Polish - polski", code: "pl" },
    { name: "Portuguese - português", code: "pt" },
    { name: "Portuguese (Brazil) - português (Brasil)", code: "pt-BR" },
    { name: "Portuguese (Portugal) - português (Portugal)", code: "pt-PT" },
    { name: "Punjabi - ਪੰਜਾਬੀ", code: "pa" },
    { name: "Quechua", code: "qu" },
    { name: "Romanian - română", code: "ro" },
    { name: "Romanian (Moldova) - română (Moldova)", code: "mo" },
    { name: "Romansh - rumantsch", code: "rm" },
    { name: "Russian - русский", code: "ru" },
    { name: "Scottish Gaelic", code: "gd" },
    { name: "Serbian - српски", code: "sr" },
    { name: "Serbo - Croatian", code: "sh" },
    { name: "Shona - chiShona", code: "sn" },
    { name: "Sindhi", code: "sd" },
    { name: "Sinhala - සිංහල", code: "si" },
    { name: "Slovak - slovenčina", code: "sk" },
    { name: "Slovenian - slovenščina", code: "sl" },
    { name: "Somali - Soomaali", code: "so" },
    { name: "Southern Sotho", code: "st" },
    { name: "Spanish - español", code: "es" },
    { name: "Spanish (Argentina) - español (Argentina)", code: "es-AR" },
    { name: "Spanish (Latin America) - español (Latinoamérica)", code: "es-419" },
    { name: "Spanish (Mexico) - español (México)", code: "es-MX" },
    { name: "Spanish (Spain) - español (España)", code: "es-ES" },
    { name: "Spanish (United States) - español (Estados Unidos)", code: "es-US" },
    { name: "Sundanese", code: "su" },
    { name: "Swahili - Kiswahili", code: "sw" },
    { name: "Swedish - svenska", code: "sv" },
    { name: "Tajik - тоҷикӣ", code: "tg" },
    { name: "Tamil - தமிழ்", code: "ta" },
    { name: "Tatar", code: "tt" },
    { name: "Telugu - తెలుగు", code: "te" },
    { name: "Thai - ไทย", code: "th" },
    { name: "Tigrinya - ትግርኛ", code: "ti" },
    { name: "Tongan - lea fakatonga", code: "to" },
    { name: "Turkish - Türkçe", code: "tr" },
    { name: "Turkmen", code: "tk" },
    { name: "Twi", code: "tw" },
    { name: "Ukrainian - українська", code: "uk" },
    { name: "Urdu - اردو", code: "ur" },
    { name: "Uyghur", code: "ug" },
    { name: "Uzbek - o‘zbek", code: "uz" },
    { name: "Vietnamese - Tiếng Việt", code: "vi" },
    { name: "Walloon - wa", code: "wa" },
    { name: "Welsh - Cymraeg", code: "cy" },
    { name: "Western Frisian", code: "fy" },
    { name: "Xhosa", code: "xh" },
    { name: "Yiddish", code: "yi" },
    { name: "Yoruba - Èdè Yorùbá", code: "yo" },
    { name: "Zulu - isiZulu", code: "zu" }
];

function Registration({ setSteps }) {
    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '2px' }, width: { xl: '76.4%', lg: '76.4%', md: '76.4%', sm: '76.4%', xs: '96%' }, alignItems: 'center', }}>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '2px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}><CircleIcon sx={{ width: '0.3em' }} /> Registro</Typography>
                <Typography sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>- - - <KeyboardArrowRight sx={{ width: '0.8em' }} /> Información Personal</Typography>
                <Typography sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>- - - <KeyboardArrowRight sx={{ width: '0.8em' }} /> Confirmación Coreo</Typography>
            </Box>

            <Box sx={{ width: '76.4%', }} >
                <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '20px', xs: '20px' }, marginBottom: '8px', fontWeight: 'bold' }}>Register for an Account</Typography>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
            </Box>

            <Box sx={{ width: '76.4%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Correo
                    </Typography>
                    <TextField type="email" placeholder="example@email.com" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Contraseña
                    </Typography>
                    <TextField type="password" placeholder="Password" sx={{ width: '100%' }} />
                </Box>


                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Confirma Contraseña
                    </Typography>
                    <TextField type="password" placeholder="Confirm Password" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                    <input type="checkbox" sx={{ outline: 'none', border: 'none', width: '15px' }} />
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> Agree with our <a style={{ color: '#0065D7' }}>Privacy</a>, <a style={{ color: '#0065D7' }}>Legal Notice</a>, <a style={{ color: '#0065D7' }}>Cookies Policy</a>.</Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                    <input type="checkbox" sx={{ outline: 'none', border: 'none', width: '15px' }} />
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> I confirm that I am a holder of <a style={{ color: '#0065D7' }}>Euro Account</a> from which I'll send the payments (Otherwise exchange will not be possible).</Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                    <input type="checkbox" sx={{ outline: 'none', border: 'none', width: '15px' }} />
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> I wish to receive commercial communications about <a style={{ color: '#0065D7' }}>Cococambios Services</a>.</Typography>
                </Box>

                <Box>
                    <button
                        onClick={() => {
                            setSteps(2)
                        }}
                        style={{
                            width: '100%',
                            borderRadius: '25px',
                            background: '#0065D7',
                            color: '#fff',
                            outline: 'none',
                            border: 'none',
                            padding: '16px 0px',
                            margin: '1rem 0rem',
                            cursor: 'pointer'
                        }}> Sign Up</button>
                </Box>

                <Box sx={{ width: '100%', textAlign: 'center' }}>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> Already have account? <Link to={'/Login'} style={{ color: '#0065D7', textDecoration: 'none' }}>Login</Link>.</Typography>
                </Box>
            </Box>


        </Box>
    )
}

function PersonalInfo({ setSteps }) {
    const [country, setCountry] = useState(countries[92]);
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleCountryChange = (event, newValue) => {
        setCountry(newValue);
        console.log(newValue)
    };

    const handlePhoneNumberChange = (event) => {
        setPhoneNumber(event.target.value);
    };

    console.log(countries, 'countries')

    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, width: { xl: '76.4%', lg: '76.4%', md: '76.4%', sm: '76.4%', xs: '96%' }, alignItems: 'center' }}>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}><CheckBox sx={{ width: '1em' }} /> Registro</Typography>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}> <CircleIcon sx={{ width: '0.3em' }} /> Información Personal</Typography>
                <Typography sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>- - - <KeyboardArrowRight sx={{ width: '0.8em' }} /> Confirmación Coreo</Typography>
            </Box>

            <Box sx={{ width: '76.4%', }} >
                <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '20px', xs: '20px' }, marginBottom: '8px', fontWeight: 'bold' }}>Información Personal</Typography>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
            </Box>

            <Box sx={{ width: '76.4%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Nombres
                    </Typography>
                    <TextField type="text" placeholder="example@email.com" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Appelidos
                    </Typography>
                    <TextField type="text" placeholder="Appelidos" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Pais
                    </Typography>
                    <Autocomplete
                        id="company"
                        options={languages_list}
                        includeInputInList
                        // freeSolo

                        // onChange={(e, value) => {
                        //   setFormData({
                        //     ...formData,
                        //     person: value || '',
                        //   });
                        // }}
                        getOptionLabel={(option) => option.name}
                        style={{ width: '100%', marginTop: '0.7rem' }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Pais"
                                variant="outlined"


                                // color="secondary"
                                // sx={{
                                //   '& .MuiOutlinedInput-root': {
                                //     '& fieldset': {
                                //       borderColor: 'white',
                                //     },
                                //     '&:hover fieldset': {
                                //       borderColor: '#711FFF',
                                //     },
                                //     '&.Mui-focused fieldset': {
                                //       borderColor: '#5A0BDF',
                                //     },

                                //     '&.Mui-error fieldset': {
                                //       borderColor: 'red',
                                //     },
                                //   },
                                //   '& .MuiFormLabel-root': {
                                //     color: '#03071e66',
                                //   },
                                //   '& .MuiFormLabel-root.Mui-focused': {
                                //     color: '#5A0BDF',
                                //   },
                                //   '& .MuiFormLabel-root.Mui-error': {
                                //     color: 'red',
                                //   },
                                // }}
                                InputProps={{
                                    ...params.InputProps,
                                    style: { width: '100%' },
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LanguageIcon /> {/* World icon at the start */}
                                        </InputAdornment>
                                    ),
                                }}
                            // onChange={(e) =>
                            //   setFormData({
                            //     ...formData,
                            //     company: e.target.value,
                            //   })
                            // }
                            />
                        )}
                    />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Ciudad
                    </Typography>
                    <TextField type="text" placeholder="Ciudad" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Provincia/Estado
                    </Typography>
                    <TextField type="text" placeholder="Provincia/Estado" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Codigo Postal
                    </Typography>
                    <TextField type="text" placeholder="Codigo Postal" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Street Address
                    </Typography>
                    <TextField type="text" placeholder="Street Address" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '49%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                            House No
                        </Typography>
                        <TextField type="text" placeholder=" House No" sx={{ width: '100%' }} />
                    </Box>

                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '5px',
                        width: '49%'
                    }}>
                        <Typography sx={{
                            fontWeight: 'bold',
                            color: '#001B58',
                            marginLeft: '5px'
                        }}>
                            Floor / Door no.
                        </Typography>
                        <TextField type="text"
                            placeholder="Floor / Door no."
                            sx={{
                                width: '100%'
                            }} />
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Pais de nacimiento
                    </Typography>
                    <Autocomplete
                        id="company"
                        options={countries}
                        includeInputInList
                        // freeSolo

                        // onChange={(e, value) => {
                        //   setFormData({
                        //     ...formData,
                        //     person: value || '',
                        //   });
                        // }}
                        getOptionLabel={(option) => option.name}
                        style={{ width: '100%', marginTop: '0.7rem' }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Pais de nacimiento"
                                variant="outlined"


                                // color="secondary"
                                // sx={{
                                //   '& .MuiOutlinedInput-root': {
                                //     '& fieldset': {
                                //       borderColor: 'white',
                                //     },
                                //     '&:hover fieldset': {
                                //       borderColor: '#711FFF',
                                //     },
                                //     '&.Mui-focused fieldset': {
                                //       borderColor: '#5A0BDF',
                                //     },

                                //     '&.Mui-error fieldset': {
                                //       borderColor: 'red',
                                //     },
                                //   },
                                //   '& .MuiFormLabel-root': {
                                //     color: '#03071e66',
                                //   },
                                //   '& .MuiFormLabel-root.Mui-focused': {
                                //     color: '#5A0BDF',
                                //   },
                                //   '& .MuiFormLabel-root.Mui-error': {
                                //     color: 'red',
                                //   },
                                // }}
                                InputProps={{
                                    ...params.InputProps,
                                    style: { width: '100%' },
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LanguageIcon /> {/* World icon at the start */}
                                        </InputAdornment>
                                    ),
                                }}
                            // onChange={(e) =>
                            //   setFormData({
                            //     ...formData,
                            //     company: e.target.value,
                            //   })
                            // }
                            />
                        )}
                    />
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        DNI/NIE/Pasaporte
                    </Typography>



                    <div style={{ display: 'flex', alignItems: 'center', width: '100%', margin: '0 auto' }}>
                        <Autocomplete
                            id="country-select"
                            options={['DNI', 'NIE', 'Pasaporte']}
                            autoHighlight
                            getOptionLabel={(option) => `${option}`}
                            value={'DNI'}


                            renderOption={(props, option) => (
                                <li style={{ fontSize: '14px', }} {...props}>
                                    {option}
                                </li>
                            )}
                            style={{ width: '25%', marginRight: '-1.3px', }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {

                                    },
                                    '&:hover fieldset': {

                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#001B58',
                                    },
                                }
                            }}

                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    inputProps={{
                                        ...params.inputProps,

                                    }}

                                />
                            )}
                        />
                        <TextField
                            id="phone-number"
                            placeholder="99999X"
                            variant="outlined"
                            value={phoneNumber}
                            onChange={handlePhoneNumberChange}
                            sx={{
                                width: '75%',
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {
                                        borderLeft: ''
                                    },
                                    '&:hover fieldset': {

                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#001B58',
                                    },
                                }
                            }}
                        />
                    </div>

                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Fecha de nacimiento
                    </Typography>

                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            sx={{
                                '& .css-o9k5xi-MuiInputBase-root-MuiOutlinedInput-root': {
                                    flexDirection: 'row-reverse',
                                    paddingLeft: '14px'
                                },
                                '& .MuiSvgIcon-root': {

                                },
                                '& .css-1yq5fb3-MuiButtonBase-root-MuiIconButton-root': {
                                    width: '100%',
                                    position: 'absolute',
                                    left: 0,
                                    borderRadius: "0",
                                    height: '100%',
                                    justifyContent: 'start'
                                }

                            }}

                        />
                    </LocalizationProvider>

                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Número de teléfono
                    </Typography>
                    <div style={{ display: 'flex', alignItems: 'center', width: '100%', margin: '0 auto' }}>
                        <Autocomplete
                            id="country-select"
                            options={countries}
                            autoHighlight
                            getOptionLabel={(option) => `${option.dial_code}`}
                            onChange={handleCountryChange}

                            value={country}
                            renderOption={(props, option) => (
                                <li style={{ fontSize: '14px' }} {...props}>
                                    <Flag code={option.code} style={{ width: '24px', marginRight: '8px' }} /> {option.dial_code}
                                </li>
                            )}
                            style={{ width: '25%', marginRight: '-1.3px', }}
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {

                                    },
                                    '&:hover fieldset': {

                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#001B58',
                                    },
                                }
                            }}

                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    inputProps={{
                                        ...params.inputProps,

                                    }}
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: (
                                            <Flag code={country.code} style={{ width: '24px', marginRight: '8px' }} />
                                        ),
                                        value: (
                                            <>
                                                <Flag code={country.code} style={{ width: '24px', marginRight: '8px' }} />
                                                +{country.dial_code}
                                            </>
                                        ),
                                    }}
                                />
                            )}
                        />
                        <TextField
                            id="phone-number"
                            placeholder="3033529829"
                            variant="outlined"
                            value={phoneNumber}
                            onChange={handlePhoneNumberChange}
                            sx={{
                                width: '75%',
                                '& .MuiOutlinedInput-root': {
                                    '& fieldset': {

                                    },
                                    '&:hover fieldset': {

                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#001B58',
                                    },
                                }
                            }}
                        />
                    </div>

                </Box>


                <Box>
                    <button
                        onClick={() => {
                            setSteps(3)
                        }}
                        style={{
                            width: '100%',
                            borderRadius: '25px',
                            background: '#0065D7',
                            color: '#fff',
                            outline: 'none',
                            border: 'none',
                            padding: '16px 0px',
                            margin: '1rem 0rem',
                            cursor: 'pointer'
                        }}> Confirm </button>
                </Box>
            </Box>


        </Box>
    )
}

function FinalStep() {
    const inputRefs = useRef([]);
    const [code, setCode] = useState([])
    const handleChange = (event, index) => {
        const { value } = event.target;
        if (value.length === 1 && index < 5) {
            inputRefs.current[index + 1].focus();

        }
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);
    };
    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, width: { xl: '76.4%', lg: '76.4%', md: '76.4%', sm: '76.4%', xs: '96%' }, alignItems: 'center' }}>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}><CheckBox sx={{ width: '1em' }} /> Registro</Typography>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}> <CheckBox sx={{ width: '1em' }} /> Información Personal</Typography>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>{code.length === 6 ? <CheckBox sx={{ width: '1em' }} /> : <> - - - <KeyboardArrowRight sx={{ width: '0.8em' }} />  <CircleIcon sx={{ width: '0.3em' }} /></>} Confirmación Coreo</Typography>
            </Box>

            <Box sx={{ width: '76.4%', }} >
                <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '20px', xs: '20px' }, marginBottom: '8px', fontWeight: 'bold' }}>Confirmación de Coreo</Typography>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}>Te hemos enviado un correo electrónico con un código de confirmación.<br /> Asegúrate de revisar la sección de spam.</Typography>
            </Box>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '76.4%' }}>
                {[...Array(6)].map((_, index) => (
                    <TextField
                        key={index}
                        inputRef={(el) => (inputRefs.current[index] = el)}
                        onChange={(e) => handleChange(e, index)}
                        inputProps={{ maxLength: 1, }}
                        placeholder="0"
                        sx={{
                            width: '70px',
                            '& .MuiOutlinedInput-root': {
                                height: { xl: "90px", lg: "80px", md: "80px" },
                                textAlign: 'center',


                            },
                            '& .MuiInputBase-input': {
                                textAlign: 'center',
                                borderColor: 'blue',
                            }

                        }}
                    />
                ))}
            </div>
            <Box sx={{ width: "76.4%" }}>
                <button
                    onClick={() => {

                    }}
                    style={{
                        width: '100%',
                        borderRadius: '25px',
                        background: '#0065D7',
                        color: '#fff',
                        outline: 'none',
                        border: 'none',
                        padding: '16px 0px',
                        margin: '1rem 0rem',
                        cursor: 'pointer'
                    }}> Confirmation </button>
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center' }}>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> Did'nt Recieve any code? <a style={{ color: '#0065D7' }}>Send Code</a>.</Typography>
            </Box>
        </Box>
    )
}

function SignUpForm({ screenHeight, setScreenHeight, screenSize }) {
    const [formData, setFormData] = useState({

    })
    const [steps, setSteps] = useState(1)
    return (
        <Box sx={{ width: '100%', display: 'flex',flexDirection:{xl:'row', lg:'row', md:'row', sm:'column-reverse', xs:'column-reverse'} }}>
            <Box sx={{ width: { xl: '65%', lg: '65%', md: '60%', sm: '100%', xs: '100%' }, paddingTop: { xl: '7rem', lg: '7rem', md: '7rem', sm: '1rem', xs: '1rem' } }}>
                {
                    steps === 1 ? <Registration steps={steps} setSteps={setSteps} formData={formData} setFormData={setFormData} /> :
                        steps === 2 ? <PersonalInfo steps={steps} setSteps={setSteps} formData={formData} setFormData={setFormData} /> :
                            steps === 3 && <FinalStep steps={steps} setSteps={setSteps} formData={formData} setFormData={setFormData} />

                }
            </Box>
            <Box sx={{ width: { xl: '34%', lg: '34%', md: '39%', sm: '76.4%', xs: '76.4%' }, display: { xl: 'flex', lg: 'flex', md: 'flex', sm: 'flex', xs: 'flex' }, flexDirection: 'column', justifyContent: 'center', height: { xl: screenHeight, lg: screenHeight, md: screenHeight, sm: screenHeight / 1.5, xs: screenHeight / 1.5 }, margin: { xs: "0 auto", sm: "0 auto", xl: 'none', lg: "none", md: 'none' } }}>
                <Slider screenHeight={screenHeight} screenSize={screenSize} />
            </Box>
        </Box>

    )
}

export default SignUpForm