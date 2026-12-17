<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-arginine&quot;}]"></div>

# D-arginine

- **generic name:** D-arginine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04027](https://go.drugbank.com/drugs/DB04027) · **PubChem:** [CID 71070](https://pubchem.ncbi.nlm.nih.gov/compound/71070)
- **molar mass:** 174.201 g/mol (C6H14N4O2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Arginine">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Buet_2026_VWF_Ag](drugs/drug_d_arginine/pd_Buet_2026_VWF_Ag.md) | von Willebrand factor antigen ← 1-deamino-8-D-arginine vasopressin · indirect response — drug stimulates the production of von Willebrand factor antigen | — | Buet S et al., Modeling 1-deamino-8-D-arginine vasopre…, Research and practice in th… (2026) | [10.1016/j.rpth.2026.107022](https://doi.org/10.1016/j.rpth.2026.107022) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Buet_2026_FVIII_C](drugs/drug_d_arginine/pd_Buet_2026_FVIII_C.md) | factor VIII activity ← 1-deamino-8-D-arginine vasopressin · indirect response — drug stimulates the production of factor VIII activity | — | Buet S et al., Modeling 1-deamino-8-D-arginine vasopre…, Research and practice in th… (2026) | [10.1016/j.rpth.2026.107022](https://doi.org/10.1016/j.rpth.2026.107022) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 13:47 | 15:27 | 0/0/0 | 1/1/0 | 0/0/0 | 503,410/53,849 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 206 matched, 144 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_17 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fox_1987.pdf` | Fox AW et al., Noncompetitive blockade of vasopressin-…, The Journal of pharmacology… (1987) | pd | 5 |  | [2960795](https://www.ncbi.nlm.nih.gov/pubmed/2960795) | metadata signals extractable PD data (EC50) |
| `Sarfaraz_1999.pdf` | Sarfaraz D et al., Effects of arginine vasopressin on cell…, The American journal of phy… (1999) | pd | 5 | [10.1152/ajpendo.1999.276.3.E596](https://doi.org/10.1152/ajpendo.1999.276.3.E596) | [10070029](https://www.ncbi.nlm.nih.gov/pubmed/10070029) | metadata signals extractable PD data (EC50) |
| `Segarra_2001.pdf` | Segarra G et al., Inhibition of nitric oxide activity by…, American journal of hyperte… (2001) | pd | 5 | [10.1016/s0895-7061(01)02208-7](https://doi.org/10.1016/s0895-7061(01)02208-7) | [11724214](https://www.ncbi.nlm.nih.gov/pubmed/11724214) | metadata signals extractable PD data (EC50) |
| `Kalinoski_1989.pdf` | Kalinoski DL et al., Specific L-arginine taste receptor site…, Brain research (1989) | pd | 4 | [10.1016/0006-8993(89)90705-1](https://doi.org/10.1016/0006-8993(89)90705-1) | [2545299](https://www.ncbi.nlm.nih.gov/pubmed/2545299) | metadata signals extractable PD data (IC50) |
| `Katusić_1992.pdf` | Katusić ZS, Endothelial L-arginine pathway and regi…, The American journal of phy… (1992) | pd | 4 | [10.1152/ajpheart.1992.262.5.H1557](https://doi.org/10.1152/ajpheart.1992.262.5.H1557) | [1590460](https://www.ncbi.nlm.nih.gov/pubmed/1590460) | metadata signals extractable PD data (EC50) |
| `Kilbinger_1994.pdf` | Kilbinger H et al., Increase by NO synthase inhibitors of a…, Naunyn-Schmiedeberg's archi… (1994) | pd | 4 | [10.1007/BF00169145](https://doi.org/10.1007/BF00169145) | [7520537](https://www.ncbi.nlm.nih.gov/pubmed/7520537) | metadata signals extractable PD data (EC50) |
| `Kompella_1995.pdf` | Kompella UB et al., Possible existence of Na(+)-coupled ami…, Life sciences (1995) | pd | 4 | [10.1016/0024-3205(95)02105-r](https://doi.org/10.1016/0024-3205(95)02105-r) | [7674833](https://www.ncbi.nlm.nih.gov/pubmed/7674833) | metadata signals extractable PD data (EC50) |
| `Maggi_1994.pdf` | Maggi CA et al., Tachykinin NK3 receptor mediates NANC h…, Regulatory peptides (1994) | pd | 4 | [10.1016/0167-0115(94)90174-0](https://doi.org/10.1016/0167-0115(94)90174-0) | [7531357](https://www.ncbi.nlm.nih.gov/pubmed/7531357) | metadata signals extractable PD data (EC50) |
| `Martinez_1994.pdf` | Martinez MC et al., Responses to vasopressin and desmopress…, The Journal of pharmacology… (1994) | pd | 4 |  | [8071854](https://www.ncbi.nlm.nih.gov/pubmed/8071854) | metadata signals extractable PD data (EC50) |
| `Martínez_1994.pdf` | Martínez MC et al., Relaxation of human isolated mesenteric…, British journal of pharmaco… (1994) | pd | 4 | [10.1111/j.1476-5381.1994.tb17005.x](https://doi.org/10.1111/j.1476-5381.1994.tb17005.x) | [7834191](https://www.ncbi.nlm.nih.gov/pubmed/7834191) | metadata signals extractable PD data (EC50) |
| `Mayer_1989.pdf` | Mayer B et al., Ca2+-dependent formation of an L-argini…, FEBS letters (1989) | pd | 4 | [10.1016/0014-5793(89)81750-8](https://doi.org/10.1016/0014-5793(89)81750-8) | [2572456](https://www.ncbi.nlm.nih.gov/pubmed/2572456) | metadata signals extractable PD data (EC50) |
| `Middleton_1993.pdf` | Middleton SJ et al., Nitric oxide affects mammalian distal c…, British journal of pharmaco… (1993) | pd | 4 | [10.1111/j.1476-5381.1993.tb13494.x](https://doi.org/10.1111/j.1476-5381.1993.tb13494.x) | [8387387](https://www.ncbi.nlm.nih.gov/pubmed/8387387) | metadata signals extractable PD data (EC50) |
| `Sahakitrungruang_2010.pdf` | Sahakitrungruang T et al., Functional characterization of vasopres…, Hormone research in paediat… (2010) | pd | 4 | [10.1159/000308167](https://doi.org/10.1159/000308167) | [20389105](https://www.ncbi.nlm.nih.gov/pubmed/20389105) | metadata signals extractable PD data (EC50) |
| `Saito_1997.pdf` | Saito M et al., 1-desamino-8-D-arginine vasopressin (DD…, Biochemical pharmacology (1997) | pd | 4 | [10.1016/s0006-2952(97)00070-1](https://doi.org/10.1016/s0006-2952(97)00070-1) | [9264324](https://www.ncbi.nlm.nih.gov/pubmed/9264324) | metadata signals extractable PD data (EC50) |
| `Schmidt_1989.pdf` | Schmidt HH et al., Enzymatic formation of nitrogen oxides…, Biochemical and biophysical… (1989) | pd | 4 | [10.1016/0006-291x(89)91067-x](https://doi.org/10.1016/0006-291x(89)91067-x) | [2590227](https://www.ncbi.nlm.nih.gov/pubmed/2590227) | metadata signals extractable PD data (EC50) |
| `Tamaoki_1996.pdf` | Tamaoki J et al., Zizyphi fructus, a constituent of antia…, Experimental lung research (1996) | pd | 4 | [10.3109/01902149609031774](https://doi.org/10.3109/01902149609031774) | [8792120](https://www.ncbi.nlm.nih.gov/pubmed/8792120) | metadata signals extractable PD data (EC50) |
| `Wallis_1992.pdf` | Wallis RA et al., Inhibition of nitric oxide synthase pro…, Neuroreport (1992) | pd | 4 | [10.1097/00001756-199207000-00026](https://doi.org/10.1097/00001756-199207000-00026) | [1384768](https://www.ncbi.nlm.nih.gov/pubmed/1384768) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 13:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abraham_1991 | irrelevant | 0 | 0 | The study investigates the airway effects of bradykinin and related peptides in sheep, and d-arginine is only mentioned as part of the chemical name of a receptor antagonist (NPC 567), not as the subject drug for PK analysis. |
| popPK | Adeagbo_2003 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of NS-398 on rat aorta and uses d-arginine methyl ester (D-NAME) only as a pharmacological tool, not as the subject of a pharmacokinetic study. |
| popPK | Agarwal_2026 | irrelevant | 0 | 0 | The paper investigates NEK1 kinase variants in ALS and contains no pharmacokinetic data for d-arginine. |
| PGx | Akhmadishina_2018 | not_relevant | 0 | 0 | The paper studies the chemical modification of peptides with triphenylphosphonium moieties and their in vitro effects, containing no data on human gene variants or pharmacogenomics. |
| popPK | Ali_1997 | irrelevant | 0 | 0 | The study is a pharmacological investigation of adenosine receptors and nitric oxide in rabbit airway smooth muscle, where D-arginine is used only as a negative control to distinguish from L-arginine, with no pharmacokinetic parameters reported. |
| popPK | Assan_1977 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of D-arginine on glucagon secretion in an isolated perfused rat pancreas, not its pharmacokinetic disposition parameters. |
| popPK | Assmus_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for DNDI-6148, not d_arginine. |
| popPK | Boer_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of airway hyperreactivity in guinea pigs, not a pharmacokinetic study, and D-arginine is used only as an inactive comparator to L-arginine. |
| popPK | Buet_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for desmopressin (DDAVP), not d-arginine. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper focuses on CAR T cell therapy and proteomics for pediatric solid tumors, with no mention of d_arginine or its pharmacokinetics. |
| popPK | Börgel_2026 | irrelevant | 0 | 0 | The paper describes molecular interactions in the circadian clock and does not involve d_arginine or pharmacokinetic parameters. |
| popPK | Camargo_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linalool, not d_arginine. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper discusses D-arginine metabolism in the context of tumor progression and UBE2C expression, not the pharmacokinetics or pharmacodynamics of D-arginine as a drug. |
| popPK | Cherian_2011 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of darbepoetin alfa in rats, using d-arginine only as a pharmacological probe to assess cerebral blood flow reactivity, not as the subject of a pharmacokinetic analysis. |
| popPK | Chiu_2020 | irrelevant | 0 | 0 | The study investigates the neuroprotective efficacy of a polyarginine peptide (R18D) in a traumatic brain injury model and does not report pharmacokinetic parameters (CL, V, etc.) for d-arginine. |
| popPK | Cloesmeijer_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Factor VIII (FVIII) in response to desmopressin, not d-arginine. |
| popPK | Conde_1991 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vascular mechanics, not a pharmacokinetic study, and D-arginine is used only as a negative control agent. |
| popPK | Del_2004 | irrelevant | 0 | 0 | The study investigates the behavioral effects of nitric oxide synthase inhibitors in rats, using D-arginine only as a negative control to demonstrate stereospecificity, and does not report any pharmacokinetic parameters for D-arginine. |
| popPK | Derkx_1983 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of DDAVP (a vasopressin analog) on blood pressure and renin, not the pharmacokinetic disposition parameters of d-arginine. |
| popPK | Dockerill_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a thrombin inhibitor using dynamic combinatorial chemistry and does not involve d_arginine or its pharmacokinetics. |
| popPK | Doods_1995 | irrelevant | 0 | 0 | The study characterizes the pharmacological activity of BIBP 3226, a neuropeptide Y antagonist, and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Dorigo_1999 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation in guinea-pig aorta where D-arginine is used only as a negative control to confirm the specificity of L-arginine, with no pharmacokinetic parameters reported. |
| popPK | Dos_2026 | irrelevant | 0 | 0 | The paper is a computational study on antimicrobial peptides for SARS-CoV-2 and does not involve d_arginine pharmacokinetics. |
| popPK | Edwards_1992 | irrelevant | 0 | 0 | The study is a mechanistic investigation of endothelin receptors and cGMP signaling in rat glomeruli, using D-arginine only as a negative control to demonstrate stereospecificity, not as a subject of pharmacokinetic analysis. |
| popPK | Elloumi_2026 | irrelevant | 0 | 0 | The paper describes a genomics platform for small cell lung cancer and does not contain any pharmacokinetic data for d-arginine. |
| popPK | Esteva-Font_2014 | irrelevant | 0 | 0 | The study focuses on urea transport inhibitors in rats and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Failli_1993 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of D-arginine esters on platelet activation mechanisms (calcium, cGMP, Na+/H+ antiporter) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for D-arginine. |
| popPK | Fox_1987 | irrelevant | 0 | 0 | The study investigates receptor pharmacology in rat tail artery and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Garcia-Villar_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of NO-synthase activation in guinea-pig ileum, where D-arginine is used only as a negative control agent, not as a subject for pharmacokinetic analysis. |
| PGx | Garifullin_2019 | not_relevant | 0 | 0 | The paper investigates the structural and biophysical properties of modified peptides, not the pharmacogenomic effects of gene variants on the PK/PD of d-arginine. |
| popPK | Grieco_2026 | irrelevant | 0 | 0 | The paper is a review on cancer genomics and RNA processing, containing no pharmacokinetic data for d-arginine. |
| popPK | Henninger_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DNDI-6148, not d_arginine. |
| popPK | Hui_1997 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of L-arginine and D-arginine on aortic relaxation and blood pressure in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of D-arginine. |
| popPK | Ivancheva_1998 | irrelevant | 0 | 0 | The study is a pharmacological investigation of NANC transmission in guinea pig ileum where D-arginine is used only as a negative control for NO synthesis, not as a subject drug for PK analysis. |
| popPK | Ivancheva_2002 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of reflex motor responses in guinea-pig intestine, not a pharmacokinetic study of d-arginine. |
| PGx | Ivancheva_2002 | not_relevant | 0 | 0 | The paper studies the physiological role of d-arginine as a control for L-arginine in guinea-pig intestine, not the pharmacokinetics or pharmacodynamics of d-arginine as a drug in humans, and contains no genetic variants. |
| popPK | Jeffries_1988 | irrelevant | 0 | 0 | The study investigates the mechanism of vasopressin action using DDAVP (a vasopressin analog) as a probe, not the pharmacokinetics of d-arginine. |
| popPK | Jovanović_1995 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of arginine vasopressin (AVP) on uterine artery contractions, not the pharmacokinetics of d-arginine. |
| popPK | Kalinoski_1989 | irrelevant | 0 | 0 | The study characterizes in vitro binding kinetics of L-arginine to taste receptors in catfish, not the pharmacokinetic disposition of D-arginine. |
| popPK | Kask_1999 | irrelevant | 0 | 0 | The study investigates the behavioral effects of a neuropeptide Y antagonist (BIBP3226) in rats and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Katusić_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of vascular reactivity where D-arginine is used as a stereoisomer control, not a pharmacokinetic study of D-arginine disposition. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of BI 836880, not d_arginine. |
| popPK | Kengatharan_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of nitric oxide synthase induction where D-arginine is used only as a negative control to demonstrate stereospecificity, not as a subject of pharmacokinetic analysis. |
| popPK | Kilbinger_1994 | irrelevant | 0 | 0 | The study is a pharmacological investigation of acetylcholine release in guinea-pig tissue where D-arginine is used as a negative control, not a pharmacokinetic study of D-arginine. |
| popPK | Kilbinger_1999 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of GABAergic inhibition of nitric oxide release in guinea-pig ileum, where D-arginine is used only as a negative control to confirm NO mediation, not as a subject for pharmacokinetic analysis. |
| popPK | Kitazawa_1996 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of motilin's effect on GI motility, where D-arginine is used only as a negative control for L-NAME, not as the subject of a pharmacokinetic analysis. |
| popPK | Knudsen_1992 | irrelevant | 0 | 0 | The study is a pharmacological investigation of the L-arginine-nitric oxide pathway in guinea-pig tissue, not a pharmacokinetic study of d-arginine. |
| popPK | Kompella_1995 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of transport mechanisms in rabbit conjunctiva, not a pharmacokinetic study reporting disposition parameters for d-arginine. |
| popPK | Lam_1996 | irrelevant | 0 | 0 | The study investigates 1-deamino-8-D-arginine vasopressin (DDAVP), which is a different drug from d-arginine. |
| popPK | Liard_1984 | irrelevant | 0 | 0 | The study investigates the hemodynamic effects of vasopressin antagonists in dogs, not the pharmacokinetics of d-arginine. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a TRPV1 pentapeptide inhibitor and its anti-allergic efficacy, containing no pharmacokinetic data for d-arginine. |
| popPK | Magafa_2019 | irrelevant | 0 | 0 | The paper focuses on the synthesis and binding affinity of neurotensin analogues, not the pharmacokinetics of d-arginine. |
| popPK | Maggi_1993 | irrelevant | 0 | 0 | The study is a pharmacological investigation of nitric oxide mediation in guinea-pig ileum, using D-arginine only as a negative control to demonstrate stereospecificity, with no pharmacokinetic parameters reported. |
| popPK | Maggi_1994 | irrelevant | 0 | 0 | no_text gate: only 142 chars of text extracted (&lt; 400) |
| popPK | Martinez_1994 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of vasopressin and desmopressin on human cerebral arteries, not the pharmacokinetics of d-arginine. |
| popPK | Martins_2006 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of CCK effects on rat duodenum, where D-arginine is used only as a negative control for nitric oxide synthesis, not as a subject drug for PK analysis. |
| popPK | Martínez_1994 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasopressin and desmopressin on human mesenteric arteries, not a pharmacokinetic study of d-arginine. |
| popPK | Mayer_1989 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| popPK | Mc_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of CAR-T cell therapies (axicabtagene ciloleucel and brexucabtagene autoleucel), not d-arginine. |
| popPK | Michelet_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of desmopressin, not d-arginine. |
| popPK | Middleton_1993 | irrelevant | 0 | 0 | no_text gate: only 86 chars of text extracted (&lt; 400) |
| popPK | Miranda_1993 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of endothelial modulation of contraction, where D-arginine is used only as a negative control to distinguish from L-arginine, with no pharmacokinetic parameters reported. |
| popPK | Mulligan_1992 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of L-arginine analogues on vasculitis in rats, using D-arginine only as a negative control, and does not report any pharmacokinetic parameters for D-arginine. |
| popPK | Nakamura_2000 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding and functional assays for a vasopressin agonist, not the pharmacokinetics of d-arginine. |
| popPK | Nilsson_2000 | irrelevant | 0 | 0 | The paper studies the mitogenic effect of neuropeptide Y on vascular smooth muscle cells and mentions a D-arginine derivative only as a receptor antagonist, not as a subject drug for PK analysis. |
| popPK | Nishanth_2014 | irrelevant | 0 | 0 | The paper reports on the isolation and bioactivity of cyclic dipeptides containing D-arginine residues, not the pharmacokinetics of the drug D-arginine. |
| PGx | Noris_1998 | not_relevant | 0 | 0 | The paper describes a genetic variant in Bernard-Soulier syndrome and its effect on platelet function and bleeding time, but does not report pharmacogenomic effects on the PK or PD of d-arginine. |
| PGx | Obser_2016 | not_relevant | 0 | 0 | The paper describes a genetic mutation in the VWF gene affecting von Willebrand factor clearance, not the pharmacokinetics or pharmacodynamics of the drug d-arginine. |
| popPK | Paul_1994 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of D-arginine on vascular permeability in guinea pigs, not its pharmacokinetic disposition parameters. |
| popPK | Peng_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of ligustrazine's mechanism of action, where D-arginine is used only as a negative control to demonstrate stereospecificity, with no pharmacokinetic parameters reported. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action and efficacy of CMTM6 inhibitors (GIC-001/GIC-005) in cancer models and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Polat_2024 | irrelevant | 0 | 0 | The paper describes the development of antimicrobial peptides containing D-arginine residues, not the pharmacokinetics of the drug d-arginine. |
| popPK | Pozo_2026 | irrelevant | 0 | 0 | The paper focuses on glycine's role in hepatocyte maturation and xenobiotic metabolism, not the pharmacokinetics of d-arginine. |
| popPK | Preijers_2021 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for clotting factors (FVIII/FIX) and desmopressin, not d-arginine. |
| popPK | Rao_1996 | irrelevant | 0 | 0 | The study is an in vitro radioligand binding assay for nitric oxide synthase, not a pharmacokinetic study of d-arginine disposition. |
| popPK | Rega_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of Cilengitide in thoracic aortic aneurysm and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Rekik_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of VIP-induced relaxation in guinea-pig smooth muscle cells, where D-arginine is used only as a negative control for L-arginine, with no pharmacokinetic parameters reported. |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The study evaluates anticoagulant efficacy for DVT prevention and does not report pharmacokinetic parameters for d-arginine. |
| popPK | Rhodes_1996 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of D-arginine on forearm blood flow (vasodilation) and does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PGx | Rieg_2008 | not_relevant | 0 | 0 | The paper studies the effect of an adenosine A1 receptor knockout on the pharmacodynamics of dDAVP (a vasopressin analog), not the pharmacokinetics or pharmacodynamics of d-arginine itself. |
| popPK | Ruiz-Durántez_2002 | irrelevant | 0 | 0 | The study investigates the neuropharmacological effects of agmatine on locus coeruleus neurons in rats, not the pharmacokinetics of d-arginine. |
| popPK | Sahakitrungruang_2010 | irrelevant | 0 | 0 | The study focuses on the functional characterization of vasopressin receptor mutations in an in vitro cell model, not the pharmacokinetics of d-arginine. |
| popPK | Saito_1997 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of DDAVP receptor binding and agonism, not a pharmacokinetic study of d-arginine. |
| popPK | Sarfaraz_1999 | irrelevant | 0 | 0 | The study investigates the effect of arginine vasopressin on cell volume regulation in astrocytes in vitro, not the pharmacokinetics of d-arginine. |
| popPK | Sato_1996 | irrelevant | 0 | 0 | The study is a mechanistic investigation of L-arginine's effect on neutrophil adherence and coronary artery function in dogs, with D-arginine used only as a negative control; no pharmacokinetic parameters (CL, V, etc.) are reported. |
| popPK | Schaeffer_1997 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology paper on coagulation factor Xa in rat aorta, and d-arginine is only mentioned as an inactive enantiomer control (N omega-nitro-D-arginine methyl ester), not as the subject drug for PK analysis. |
| popPK | Schlemper_1994 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of bradykinin-induced relaxation in guinea-pig trachea, where D-arginine is used only as a negative control to demonstrate stereospecificity of NO synthase inhibition, not as a subject drug for PK analysis. |
| popPK | Schmidt_1989 | irrelevant | 0 | 0 | The study is an in-vitro enzymatic mechanism study on L-arginine metabolism in bovine brain cytosol, not a pharmacokinetic study of d-arginine disposition. |
| popPK | Schulz_2026 | irrelevant | 0 | 0 | The paper describes structure-based drug design for tyrosine kinase inhibitors in GIST and does not involve d_arginine or its pharmacokinetics. |
| popPK | Segarra_2001 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of nitric oxide inhibition in human renal arteries, not a pharmacokinetic study of d-arginine. |
| popPK | Serrano-Martínez_2026 | irrelevant | 0 | 0 | The paper focuses on the antileishmanial activity of plant metabolites (caffeic acid, etc.) and does not study the pharmacokinetics of d-arginine. |
| popPK | Sheridan_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of pulmonary vasorelaxation and does not report any pharmacokinetic parameters for d-arginine. |
| popPK | Sobral_2026 | irrelevant | 0 | 0 | The paper focuses on the design and binding affinity of PSMA-targeted radioconjugates for prostate cancer, not the pharmacokinetics of d-arginine. |
| popPK | Soria-Chacartegui_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tramadol, not d-arginine. |
| popPK | Srour_2026 | irrelevant | 0 | 0 | The paper focuses on the immunological mechanism of PRMT7 and a PROTAC compound (MS54) in T cells, containing no pharmacokinetic data for d-arginine. |
| PGx | Szende_2001 | not_relevant | 0 | 0 | The paper discusses the biological roles of arginine derivatives in cancer but does not report pharmacogenomic effects on the PK or PD of D-arginine. |
| popPK | Tamaoki_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of nitric oxide generation where D-arginine is used only as a negative control to demonstrate stereospecificity, not as a subject for pharmacokinetic analysis. |
| popPK | Tamaoki_1996 | irrelevant | 0 | 0 | The study investigates the mechanism of ciliary motility and NO generation in canine tracheal epithelium, using D-arginine only as a negative control for L-arginine, and does not report any pharmacokinetic parameters for D-arginine. |
| PGx | Tasatargil_2003 | not_relevant | 0 | 0 | The study investigates the mechanism of NANC relaxation in guinea-pig pulmonary arteries and does not report any pharmacogenomic effects on the PK or PD of d-arginine. |
| popPK | Thomas_2022 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for isoniazid, not d_arginine. |
| popPK | Tricot_1994 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic kinetics of a bacterial enzyme, not the pharmacokinetics of d-arginine in a biological system. |
| popPK | Tuncel_2004 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of smooth muscle relaxation in guinea pig trachea, not a pharmacokinetic study, and D-arginine is used only as a negative control. |
| popPK | Van_1998 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of neuropeptide YY1 receptors, and d-arginine is only mentioned as part of the chemical name of an antagonist (BIBP3226), not as the subject drug for PK analysis. |
| popPK | Van_2001 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of motilin and erythromycin on human colon smooth muscle, not the pharmacokinetics of d-arginine. |
| popPK | Wallis_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of nitric oxide synthase inhibition where D-arginine is used only as a stereo-specific control agent, not as the subject of pharmacokinetic analysis. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper describes the mechanistic binding of a monoclonal antibody to a receptor and does not involve d_arginine or pharmacokinetic parameters. |
| popPK | Williams_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 1-desamino-8-D-arginine vasopressin (DDAVP), not the drug d_arginine. |
| popPK | Woodcock_1986 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of vasopressin and angiotensin II in rat adrenal cells, not the pharmacokinetics of d-arginine. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not d_arginine. |
| popPK | Zhang_1994 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of angiotensin II contractions in rabbit aorta where D-arginine is used only as a negative control to distinguish from L-arginine, with no pharmacokinetic parameters reported. |
| popPK | Zhang_1995 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of vascular contraction in rabbit renal artery, not a pharmacokinetic study, and D-arginine is used only as a negative control. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper investigates the epigenetic regulation of DAG1 in oral squamous cell carcinoma and contains no pharmacokinetic data for d-arginine. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The paper is a review of KRAS-targeted cancer therapies and does not contain any pharmacokinetic data for d-arginine. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper investigates a sialidase inhibitor for ulcerative colitis and does not report pharmacokinetic parameters for d-arginine. |
| PGx | Zhou_2015 | not_relevant | 0 | 0 | The paper studies fluid homeostasis in PPARγ knockout mice and mentions 1-desamino-8-D-arginine vasopressin (a vasopressin analog) as a treatment, but does not report pharmacogenomic effects on the PK/PD of d-arginine itself. |
| PGx | Zhu_2024 | not_relevant | 0 | 0 | The paper investigates the mechanism of a traditional Chinese medicine formula for male fertility and mentions D-arginine metabolism as a pathway, but does not report pharmacogenomic effects on the PK/PD of d_arginine. |
| PGx | Zhu_2026 | not_relevant | 0 | 0 | The paper studies plant physiology and stress responses in mung beans, not human pharmacogenomics or drug metabolism. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_arginine%5D&amp;body=Drug%3A%20d_arginine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_arginine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
