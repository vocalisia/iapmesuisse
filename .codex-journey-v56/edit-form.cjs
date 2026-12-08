const fs=require('node:fs'),assert=require('node:assert/strict');const file='components/ContactForm.tsx';let s=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
function change(a,b){assert(s.includes(a),a.slice(0,80));s=s.replace(a,b);}
change("import { useRef, useState } from 'react';","import { useEffect, useRef, useState } from 'react';");
change("import { useTranslations } from 'next-intl';","import { useLocale, useTranslations } from 'next-intl';\n\nconst NEEDS = [{id:'audit',label:'Faire le point avec un audit IA'},{id:'integration',label:'Automatiser une tâche ou relier mes outils'},{id:'formation',label:'Former mon équipe'},{id:'strategie',label:'Structurer mon projet IA'}];");
change("  const sending = useRef(false);",`  const sending = useRef(false);
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [selectedNeed, setSelectedNeed] = useState('');
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const needField = useRef<HTMLSelectElement>(null);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const previousStep = useRef(0);
  useEffect(() => {const value = new URLSearchParams(window.location.search).get('besoin');if(NEEDS.some(item => item.id === value)) setSelectedNeed(value!);}, []);
  useEffect(() => {if(previousStep.current !== step){previousStep.current = step;stepHeading.current?.focus();stepHeading.current?.scrollIntoView({block:'start'});}}, [step]);
  function advance(){if(!needField.current?.reportValidity() || !messageField.current?.reportValidity()) return;if(!messageField.current.value.trim()){messageField.current.focus();return;}setStep(1);}
`);
change("    if (sending.current) return;","    if (sending.current) return;\n    if(locale === 'fr' && step === 0){advance();return;}\n    if(locale === 'fr' && (!NEEDS.some(item => item.id === selectedNeed) || !formData.message.trim())){setStep(0);return;}");
change("          message: formData.message,","          message: locale === 'fr' ? `Besoin : ${NEEDS.find(item => item.id === selectedNeed)?.label}\\n\\n${formData.message}` : formData.message,");
const marker='  return (\n    <form onSubmit={handleSubmit}';assert(s.includes(marker));s=s.replace(marker,fs.readFileSync(__dirname+'/form-view.txt','utf8')+marker);fs.writeFileSync(file,s);console.log('French guided form added; existing /api/contact transport, success handling and analytics retained');
