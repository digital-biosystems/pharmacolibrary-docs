<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C07A&quot;,&quot;href&quot;:&quot;atc/C07A.md&quot;},{&quot;label&quot;:&quot;acebutolol&quot;}]"></div>

# acebutolol

- **generic name:** acebutolol
- **ATC codes:** `C07AB04`, `C07BB04`
- **DrugBank:** [DB01193](https://go.drugbank.com/drugs/DB01193) · **PubChem:** [CID 1978](https://pubchem.ncbi.nlm.nih.gov/compound/1978)
- **molar mass:** 336.4259 g/mol (C18H28N2O4) — DrugBank
- **groups:** approved, investigational

## About

Acebutolol is a cardioselective beta blocker used to treat high blood pressure, irregular heartbeats, and chest pain. It is given by mouth as a tablet or capsule, with good absorption. It is approved for medical use and remains available.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418857](https://www.wikidata.org/wiki/Q418857), [Wikipedia](https://en.wikipedia.org/wiki/Acebutolol?oldid=1329237940) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Oualha_2024_amastigote_viability](drugs/drug_acebutolol/pd_Oualha_2024_amastigote_viability.md) | amastigote viability ← Acebutolol · direct sigmoid Emax (Hill) effect | — | Oualha R et al., Approved drugs successfully repurposed…, Frontiers in cellular and i… (2024) | [10.3389/fcimb.2024.1403589](https://doi.org/10.3389/fcimb.2024.1403589) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Oualha_2024_promastigote_viability](drugs/drug_acebutolol/pd_Oualha_2024_promastigote_viability.md) | promastigote viability ← Acebutolol · direct sigmoid Emax (Hill) effect | — | Oualha R et al., Approved drugs successfully repurposed…, Frontiers in cellular and i… (2024) | [10.3389/fcimb.2024.1403589](https://doi.org/10.3389/fcimb.2024.1403589) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Singh_1985_reduced](drugs/drug_acebutolol/pd_Singh_1985_reduced.md) | reduced ← acebutolol · disease-progression model | — | Singh BN et al., Acebutolol. A review of its pharmacolog…, Drugs (1985) | [10.2165/00003495-198529060-00003](https://doi.org/10.2165/00003495-198529060-00003) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">rat</span> | [Abrahamsson_1989_atrial_rate](drugs/drug_acebutolol/pd_Abrahamsson_1989_atrial_rate.md) | atrial rate ← acebutolol · direct Emax (saturable) effect | — | Abrahamsson T, Characterization of the beta 1-adrenoce…, European journal of pharmac… (1989) | [10.1016/0014-2999(89)90238-0](https://doi.org/10.1016/0014-2999(89)90238-0) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Fleurot_1991_percent_reduction_in_heart_rate_during_exercise](drugs/drug_acebutolol/pd_Fleurot_1991_percent_reduction_in_heart_rate_during_exercise.md) | percent reduction in heart rate during exercise ← acebutolol · direct log-linear effect | — | Fleurot O et al., A comparative pharmacokinetic and pharm…, Fundamental & clinical phar… (1991) | [10.1111/j.1472-8206.1991.tb00749.x](https://doi.org/10.1111/j.1472-8206.1991.tb00749.x) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">rat</span> | [Klug_1994_Dys](drugs/drug_acebutolol/pd_Klug_1994_Dys.md) | dysmorphogenesis ← acebutolol · direct Emax (saturable) effect | — | Klug S et al., Toxicity of beta-blockers in a rat whol…, Archives of toxicology (1994) | [10.1007/s002040050085](https://doi.org/10.1007/s002040050085) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=acebutolol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |
| excretion | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ADRB1 (partial agonist), ADRB2 (partial agonist).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 04:02 | 0:01 | 0/0/0 | 3/3/0 | 0/0/0 | 1,581/82 | einfracz / qwen3.8-27b | 10 | 9/2 | 4/6 | 0 |

## Coverage

- **PubMed hits:** 48 matched, 48 returned
- **screened:** 5  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cheung_2009_PAGE.pdf` | S.Y. Amy Cheung et al., Development of a closed loop whole body…, PAGE (2009) | popPK | 5 |  |  | The paper reports a PBPK model for acebutolol in rats, providing partition coefficients (Kp) but not standard population PK parameters like clearance (CL) or volume (V) for the parent drug in a standard compartmental sense. |
| `Neuhoff_2000.pdf` | Neuhoff S et al., Affinities at the verapamil binding sit…, International journal of cl… (2000) | pd | 4 | [10.5414/cpp38168](https://doi.org/10.5414/cpp38168) | [10783826](https://www.ncbi.nlm.nih.gov/pubmed/10783826) | metadata signals extractable PD data (IC50) |
| `Sawutz_1985.pdf` | Sawutz DG et al., Characterization of monoclonal antibodi…, Journal of immunology (Balt… (1985) | pd | 4 |  | [2993414](https://www.ncbi.nlm.nih.gov/pubmed/2993414) | metadata signals extractable PD data (IC50) |
| `Street_1984.pdf` | Street JA et al., Inhibition of synaptosomal [3H]noradren…, European journal of pharmac… (1984) | pd | 4 | [10.1016/0014-2999(84)90263-2](https://doi.org/10.1016/0014-2999(84)90263-2) | [6148250](https://www.ncbi.nlm.nih.gov/pubmed/6148250) | metadata signals extractable PD data (IC50) |
| `Stupack_1999.pdf` | Stupack DG et al., Heterogeneity among beta-adrenoreceptor…, Canadian journal of physiol… (1999) | pd | 4 |  | [10537226](https://www.ncbi.nlm.nih.gov/pubmed/10537226) | metadata signals extractable PD data (IC50) |
| `Maideen_2021.pdf` | Maideen NMP et al., A Review on Pharmacokinetic and Pharmac…, Current drug metabolism (2021) | pgx | 7 | [10.2174/1389200222666210614112529](https://doi.org/10.2174/1389200222666210614112529) | [34182907](https://www.ncbi.nlm.nih.gov/pubmed/34182907) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-12-08 04:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abrahamsson_1989 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of beta-adrenoceptor affinity and efficacy in rat atria, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Beresford_1986 | irrelevant | 0 | 0 | The paper is a review of betaxolol, and acebutolol is only mentioned as a comparator drug without any specific pharmacokinetic parameter values reported for it. |
| PD | Beresford_1986 | not_relevant | 2 | 1 | The paper is a review of betaxolol; acebutolol is only mentioned as a comparator in qualitative statements (e.g., 'more effective than acebutolol') without providing specific numeric PD parameters or concentration-effect data for acebutolol. |
| popPK | Capponi_1977 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of renin release from rat kidney slices and does not report any pharmacokinetic parameters for acebutolol. |
| popPK | Cheung_2009_PAGE | relevant | 5 | 4 | The paper reports a PBPK model for acebutolol in rats, providing partition coefficients (Kp) but not standard population PK parameters like clearance (CL) or volume (V) for the parent drug in a standard compartmental sense. |
| popPK | Chou_2023 | irrelevant | 0 | 0 | The study investigates the cutaneous analgesic effects of beta-blockers in rats and does not report pharmacokinetic parameters for acebutolol. |
| PD | Collins_1975 | not_relevant | 2 | 0 | The text mentions a pharmacodynamic study correlating beta-blockade with plasma levels but provides no numeric PD parameters, effect magnitudes, or concentration-effect data, focusing instead on PK and metabolism. |
| popPK | Dhalla_1976 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on calcium uptake and ATPase activity in subcellular fractions, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Escoubet_1986 | irrelevant | 0 | 0 | The study is a pharmacodynamic comparison of beta-blockers using ECG recordings and does not report pharmacokinetic parameters for acebutolol. |
| popPK | Fleurot_1991 | relevant | 8 | 2 | The paper is a relevant PK study of acebutolol, but the provided evidence contains only qualitative comparisons and relative bioavailability statements without specific numeric values for clearance, volume, or half-life. |
| popPK | Frais_1985 | irrelevant | 1 | 0 | The study is a haemodynamic comparison focusing on blood pressure and heart rate effects, reporting only plasma concentrations without any pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Först_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of membrane interactions using fluorescence and simulations, reporting no pharmacokinetic parameters. |
| PD | Först_2014 | not_relevant | 0 | 0 | The paper investigates biophysical interactions with lipid membranes using fluorescence and simulations, not pharmacodynamic exposure-response relationships or dose-effect curves for clinical endpoints. |
| popPK | Gribbin_1981 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of bronchial and cardiac beta-adrenoceptor blockade, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.) for acebutolol. |
| popPK | Gülker_1981 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of hemodynamic effects in dogs and does not report any pharmacokinetic parameters for acebutolol. |
| popPK | Harrison_1987 | irrelevant | 2 | 1 | This is a review article that discusses pharmacokinetic properties qualitatively and provides only general ranges for half-life and bioavailability in a comparison table, lacking specific quantitative disposition parameters (CL, V, Q, ka) or a compartmental model for acebutolol. |
| PD | Harrison_1987 | not_relevant | 1 | 0 | The text is a review discussing general pharmacokinetic and pharmacodynamic properties of beta-blockers without providing specific numeric PD parameters or exposure-response data for acebutolol. |
| popPK | Harry_1989 | irrelevant | 0 | 0 | The paper is a review of epanolol's pharmacodynamics, and acebutolol is only mentioned as a comparator for intrinsic activity without any pharmacokinetic parameters. |
| PD | Harry_1989 | not_relevant | 1 | 0 | The text is a qualitative review of epanolol's pharmacodynamics and only mentions acebutolol for relative comparison without providing any numeric PD parameters or exposure-response data. |
| popPK | Hirosawa_2023 | irrelevant | 2 | 0 | The study focuses on drug-drug interactions and enzyme inhibition (Ki) of acebutolol by orlistat, reporting only AUC changes rather than standard quantitative disposition parameters like clearance, volume, or half-life. |
| PD | Hirosawa_2023 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition kinetics (Ki) and in vivo PK changes (AUC) due to drug-drug interaction, but does not report a pharmacodynamic (exposure-response or dose-response) relationship for acebutolol. |
| popPK | Kendall_1984 | irrelevant | 2 | 0 | The study reports only qualitative changes in AUC and Cmax for acebutolol without providing specific quantitative PK parameter values (CL, V, ka, etc.). |
| PD | Kendall_1984 | not_relevant | 0 | 0 | The paper reports only pharmacokinetic parameters (AUC, Cmax) affected by oral contraceptives and contains no pharmacodynamic or exposure-response analysis. |
| popPK | Klug_1994 | irrelevant | 0 | 0 | The study is an in vitro embryotoxicity assay measuring drug concentrations in rat embryos, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Kober_1982 | irrelevant | 1 | 0 | The study reports pharmacodynamic effects (heart rate, ST-segment) rather than quantitative pharmacokinetic parameters (CL, V, ka). |
| popPK | Kumar_2023 | irrelevant | 0 | 0 | The study focuses on the repurposing of telmisartan for breast cancer using in-silico and in-vitro methods, with acebutolol serving only as a comparator ligand in virtual screening without any pharmacokinetic data. |
| PD | Kumar_2023 | not_relevant | 0 | 0 | The paper focuses on telmisartan and does not report any pharmacodynamic or exposure-response data for acebutolol. |
| popPK | Lemmer_1982 | irrelevant | 1 | 0 | The paper is a general review of beta-blockers that only qualitatively categorizes acebutolol's half-life range without providing specific quantitative PK parameters or compartmental model values. |
| PD | Lemmer_1982 | not_relevant | 1 | 0 | The text is a general review discussing the pharmacological properties of beta-blockers, including acebutolol, but it does not report specific numeric PD parameters (Emax, EC50) or an extractable concentration-effect curve for acebutolol. |
| popPK | Lumley_1977 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of adrenoceptor subtypes using guinea-pig atria, reporting pA2 values for antagonism rather than pharmacokinetic disposition parameters for acebutolol. |
| popPK | MacGregor_1983 | irrelevant | 0 | 0 | The paper is a clinical efficacy study on blood pressure and metabolic effects, not a pharmacokinetic study, and contains no PK parameters for acebutolol. |
| PD | MacGregor_1983 | not_relevant | 3 | 2 | The paper reports a qualitative "flat dose response" for thiazide in the presence of acebutolol but does not provide numeric PD parameters (e.g., Emax, EC50) or a quantitative concentration-effect curve for acebutolol itself. |
| popPK | Magder_1983 | irrelevant | 1 | 0 | The study focuses on hemodynamic effects and relative concentrations for equipotent blocking doses in dogs, without reporting quantitative pharmacokinetic disposition parameters (CL, V, ka) for acebutolol. |
| popPK | Maideen_2021 | irrelevant | 0 | 0 | The paper is a review of drug interactions without original quantitative pharmacokinetic parameter values for acebutolol. |
| PD | Maideen_2021 | not_relevant | 1 | 0 | The paper is a qualitative review of drug interactions and does not report specific numeric PD parameters or concentration-effect curves for acebutolol. |
| PGx | Maideen_2021 | not_relevant | 0 | 0 | The paper is a review of drug-drug interactions, not pharmacogenomic effects on acebutolol. |
| popPK | Marie_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cardioprotection in isolated guinea pig hearts and does not report pharmacokinetic parameters for acebutolol. |
| PD | Marie_1989 | not_relevant | 2 | 2 | The paper reports a single-dose comparative study of cardioprotection (stroke volume recovery) rather than a dose-response or exposure-response relationship with derived PD parameters like Emax or EC50. |
| popPK | Neuhoff_2000 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of P-glycoprotein binding affinities (IC50) and does not report pharmacokinetic disposition parameters for acebutolol. |
| PD | Neuhoff_2000 | not_relevant | 0 | 0 | The paper reports in vitro P-glycoprotein binding affinities (IC50) for acebutolol and its metabolite, which is a pharmacokinetic/transporter interaction study, not a pharmacodynamic exposure-response or dose-response relationship for the drug's therapeutic effect. |
| popPK | Oualha_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-Leishmania activity of acebutolol, reporting IC50 values rather than pharmacokinetic parameters. |
| PGx | PMID38951961_2024 | not_relevant | 0 | 0 | The paper discusses beta-blockers generally and specifically metoprolol, but explicitly states there is insufficient evidence for CYP2D6 and other beta-blockers (including acebutolol) or for the other genes evaluated. |
| popPK | Pringle_1987 | irrelevant | 0 | 0 | The study is a pharmacodynamic comparison of cardioselectivity and does not report any pharmacokinetic parameters for acebutolol. |
| popPK | Puşcas_1985 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of carbonic anhydrase activity and does not report any pharmacokinetic parameters for acebutolol. |
| PGx | Rouby_1982 | not_relevant | 0 | 0 | The paper discusses clinical resistance to sodium nitroprusside and the use of acebutolol as a rescue therapy, but it does not report any pharmacogenomic effects (gene variants) on the PK or PD of acebutolol. |
| popPK | Sakuta_1992 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of ion channel blockade in Xenopus oocytes and does not report pharmacokinetic parameters for acebutolol. |
| popPK | Sawutz_1985 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| PD | Sawutz_1985 | not_relevant | 0 | 0 | The paper focuses on the characterization of monoclonal antibodies to alprenolol as receptor binding models, not on the pharmacodynamics or exposure-response of acebutolol. |
| popPK | Schliep_1984 | irrelevant | 0 | 0 | The study focuses on the beta-adrenoceptor selectivity of bisoprolol, with acebutolol serving only as a comparator for receptor activity rather than being the subject of a pharmacokinetic analysis. |
| PD | Schliep_1984 | not_relevant | 3 | 2 | The paper reports beta-selectivity ratios (IC50 ratios) for acebutolol but does not provide the underlying concentration-effect curves or specific PD parameters (like Emax or absolute IC50) for acebutolol itself, focusing instead on bisoprolol. |
| popPK | Scott_1995 | relevant | 9 | 0 | The paper describes a PKPD study of acebutolol with quantitative modeling, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Silke_1984 | irrelevant | 1 | 0 | The study is a comparative haemodynamic dose-response trial that does not report quantitative pharmacokinetic parameters (e.g., clearance, volume) for acebutolol. |
| PD | Silke_1984 | not_relevant | 3 | 2 | The paper reports qualitative comparative haemodynamic effects of single fixed doses but does not provide numeric concentration-effect data, dose-response curves, or specific PD parameters (e.g., EC50, Emax) for acebutolol. |
| popPK | Silke_1984_2 | irrelevant | 2 | 0 | The study focuses on hemodynamic dose-response effects and reports plasma concentrations but does not provide quantitative pharmacokinetic disposition parameters such as clearance, volume of distribution, or half-life. |
| popPK | Silke_1985 | irrelevant | 2 | 0 | The study reports hemodynamic effects and mentions plasma concentrations but does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for acebutolol. |
| popPK | Street_1984 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| PD | Street_1984 | not_relevant | 0 | 0 | The paper focuses on in vitro inhibition of noradrenaline uptake and lipophilicity, not in vivo pharmacodynamic or exposure-response relationships for acebutolol. |
| popPK | Stupack_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of renal tubule uptake inhibition, not a pharmacokinetic study reporting disposition parameters for acebutolol. |
| PD | Stupack_1999 | not_relevant | 4 | 3 | The paper reports IC50 values for propranolol, but explicitly states that acebutolol did not show dose-dependent inhibition, so no numeric PD parameters are available for the target drug. |
| popPK | Thomas_1986 | irrelevant | 0 | 0 | The study assesses beta-adrenoceptor selectivity and pharmacodynamic effects (heart rate, airway conductance) rather than reporting quantitative pharmacokinetic disposition parameters for acebutolol. |
| PD | Thomas_1986 | not_relevant | 3 | 2 | The study reports comparative pharmacodynamic effects (heart rate reduction and dose ratios) at fixed doses, but does not provide concentration-effect data, PK parameters, or a fitted PD model with numeric parameters like Emax or EC50. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacebutolol%5D&amp;body=Drug%3A%20acebutolol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_acebutolol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
