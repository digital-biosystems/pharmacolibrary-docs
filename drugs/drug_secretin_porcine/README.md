<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Secretin porcine&quot;}]"></div>

# Secretin porcine

- **generic name:** Secretin porcine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09527](https://go.drugbank.com/drugs/DB09527) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Secretin">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| secretin_porcine | metabolite | 3055.46 | C130H220N44O41 | PubChem | [16158472](https://pubchem.ncbi.nlm.nih.gov/compound/16158472) | Windstetter_1997 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22 — no SI value to build from</sub> | [Windstetter_1997_reference](drugs/drug_secretin_porcine/SecretinPorcine_Windstetter1997_reference.md) | — | 1-compartment (no model) | 2 | Windstetter D et al., Renal function and renotropic effects o…, European journal of medical… (1997) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 18:39 | 5:16 | 1/0/0 | 0/0/0 | 0/0/0 | 162,962/17,185 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 106 matched, 83 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fahrenkrug_1978.pdf` | Fahrenkrug J et al., Elimination of porcine secretin in pigs, Clinical science and molecu… (1978) | popPK | 10 | [10.1042/cs0540061](https://doi.org/10.1042/cs0540061) | [620494](https://pubmed.ncbi.nlm.nih.gov/620494) | The paper reports explicit quantitative PK parameters (clearance 15.4 ml min-1 kg-1, Vd 64.4 ml/kg, t1/2 2.6 min) for porcine secretin in pigs. |
| `Knuchel_1989.pdf` | Knuchel J et al., Effect of secretin on bile formation in…, Gastroenterology (1989) | popPK | 8 | [10.1016/0016-5085(89)91503-5](https://doi.org/10.1016/0016-5085(89)91503-5) | [2777046](https://pubmed.ncbi.nlm.nih.gov/2777046) | Reports secretin half-life (5 min) in rats but lacks volume/clearance parameters and compartmental model details in the provided text. |
| `Naruse_1980.pdf` | Naruse S, Renal handling of secretin in dogs: fre…, Metabolism: clinical and ex… (1980) | popPK | 8 | [10.1016/0026-0495(80)90151-1](https://doi.org/10.1016/0026-0495(80)90151-1) | [7453568](https://pubmed.ncbi.nlm.nih.gov/7453568) | The study reports the renal clearance of porcine secretin in dogs, providing quantitative insights into its disposition via the kidney, though specific systemic PK parameters like total body clearance or volume of distribution are not explicitly quantified with numeric values in the text. |
| `Windstetter_1997.pdf` | Windstetter D et al., Renal function and renotropic effects o…, European journal of medical… (1997) | popPK | 6 |  | [9348270](https://pubmed.ncbi.nlm.nih.gov/9348270) | The abstract reports a specific metabolic clearance value (2900 vs 1660 ml/min*m2) for secretin, which is a quantitative pharmacokinetic parameter. |
| `Robberecht_1998.pdf` | Robberecht P et al., Influence of selective VIP receptor ago…, European journal of pharmac… (1998) | pd | 4 | [10.1016/s0014-2999(98)00662-1](https://doi.org/10.1016/s0014-2999(98)00662-1) | [9831296](https://www.ncbi.nlm.nih.gov/pubmed/9831296) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 18:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acheson_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for theophylline and antipyrine, not for secretin_porcine; secretin is only mentioned as part of a diagnostic test. |
| popPK | Alpini_1988 | irrelevant | 0 | 0 | The study measures biliary physiology and secretion response to secretin in rats, but does not report pharmacokinetic parameters (CL, V, T1/2) for secretin_porcine itself. |
| popPK | Arvanitakis_1978 | irrelevant | 0 | 0 | The paper is a review of diagnostic methods for pancreatitis and does not report pharmacokinetic parameters for secretin. |
| popPK | Ashley_1994 | irrelevant | 0 | 0 | The study investigates pancreatic physiology (pH and blood flow) in response to secretin stimulation, not the pharmacokinetic parameters (CL, V, etc.) of secretin itself. |
| popPK | Barnhart_1978 | irrelevant | 0 | 0 | The study measures the biliary clearance of erythritol and mannitol in dogs, using secretin only as a physiological agent to induce choleresis, rather than characterizing the pharmacokinetics of secretin itself. |
| popPK | Bhat_1997 | irrelevant | 0 | 0 | The study focuses on bile flow and composition in baboons, using secretin as a choleretic agent to assess hepatic function, rather than measuring the pharmacokinetic disposition parameters (CL, V, etc.) of secretin itself. |
| popPK | Borazan_2007 | irrelevant | 0 | 0 | The study measures serum levels of secretin (along with other hormones) to assess renal function, rather than performing a pharmacokinetic study of secretin dosing and disposition. |
| popPK | Bornschein_1976 | irrelevant | 0 | 0 | The paper describes a diagnostic test for pancreatic function using a synthetic peptide and PABA clearance, not the pharmacokinetics of secretin_porcine. |
| popPK | Boyer_1974 | irrelevant | 0 | 0 | The study evaluates the biliary clearance of mannitol, with secretin used only as a choleretic agent to stimulate ductular secretion, and reports no pharmacokinetic parameters for secretin. |
| popPK | Buanes_1988 | irrelevant | 0 | 0 | The study investigates pancreatic exocrine secretion and cellular morphology, not the pharmacokinetic disposition parameters (CL, V, t1/2) of secretin. |
| popPK | Choi_2012 | irrelevant | 0 | 0 | The paper describes a clinical trial of secretin's efficacy in stone clearance, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Cucchiaro_1992 | irrelevant | 0 | 0 | The study investigates the physiological effect of liver denervation on biliary secretion in dogs using secretin as a challenge agent, not the pharmacokinetic parameters (CL, V, etc.) of secretin itself. |
| popPK | Cummings_1984 | irrelevant | 0 | 0 | The paper investigates biliary physiology (calcium secretion) in dogs and uses secretin as a tool to induce ductular flow, not as a subject of pharmacokinetic analysis. |
| popPK | DeMar_1989 | irrelevant | 0 | 0 | The study measures pancreatic blood flow using secretin as a secretagogue, not the pharmacokinetic disposition parameters (CL, V, half-life) of the drug secretin itself. |
| popPK | DeMar_1991 | irrelevant | 0 | 0 | The paper investigates pancreatic blood flow and exocrine secretion, not the pharmacokinetic disposition parameters (CL, V, ka) of secretin_porcine, which is used here as a secretagogue/co-administered agent. |
| popPK | Derugin_1979 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of amylase isoenzymes, not secretin, which was used only as a stimulus agent. |
| popPK | Diem_1991 | irrelevant | 0 | 0 | The study uses secretin as a physiological stimulus to test pancreatic function, not as a drug to assess its own pharmacokinetic parameters. |
| popPK | Dällenbach_1995 | irrelevant | 0 | 0 | The paper studies the mechanistic effect of colchicine on secretin-induced bile flow and does not report pharmacokinetic parameters for secretin. |
| popPK | Fahrenkrug_1976 | irrelevant | 1 | 0 | The study measures secretin concentrations in the context of gastrin physiology (secretagogue effect) rather than dosing secretin to determine its pharmacokinetic parameters (CL, V, etc.). |
| popPK | Forker_1967 | irrelevant | 0 | 0 | The study investigates bile formation and clearance of mannitol/erythritol in guinea pigs, with secretin mentioned only as a modulator of ductal fluid transfer, not as the subject of pharmacokinetic analysis. |
| popPK | Fukumoto_1980 | irrelevant | 0 | 0 | Secretin is used as a secretagogue to stimulate bile flow in a study of ANIT-induced cholestasis, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Gardner_1985 | irrelevant | 0 | 0 | The study investigates the binding of VIP to rat liver cells and does not report population-pharmacokinetic parameters for secretin_porcine. |
| popPK | Glad_1997 | irrelevant | 0 | 0 | The study investigates vagal nerve stimulation and bicarbonate secretion in pigs, with no pharmacokinetic parameters (CL, V, etc.) reported for secretin_porcine. |
| popPK | Godbole_2022 | irrelevant | 0 | 0 | The study is a biomarker analysis of secretin receptor (SCTR) gene expression in biliary atresia, not a pharmacokinetic study of the drug secretin_porcine. |
| popPK | HACKI_1977 | irrelevant | 0 | 0 | The study measures pancreatic bicarbonate secretion and plasma immunoreactivity (pharmacodynamics/exposure) in response to secretin infusion, but does not report quantitative pharmacokinetic parameters such as clearance (CL), volume of distribution (Vd), or half-life with volume for the drug's disposition. |
| popPK | Hilsted_1980 | irrelevant | 1 | 1 | The study measures physiological plasma concentrations of secretin during exercise, not the pharmacokinetic parameters (CL, V, etc.) of the administered drug secretin_porcine. |
| popPK | Hupe-Sodmann_1995 | irrelevant | 0 | 0 | The paper focuses on the in-vitro enzymatic processing of GLP-1 by NEP 24.11, and while secretin is mentioned as a substrate, no pharmacokinetic parameters (CL, V, etc.) for secretin_porcine are reported. |
| popPK | Isenberg_1984 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of secretin on duodenal bicarbonate secretion, not its pharmacokinetic disposition. |
| popPK | Jowell_2000 | irrelevant | 0 | 0 | The study reports pharmacodynamic endpoints (bicarbonate output) for a secretin stimulation test, not pharmacokinetic disposition parameters (CL, V, ka) for secretin. |
| popPK | Kirchner_1986 | irrelevant | 0 | 0 | The study uses secretin as a comparator vasodilator agent to test the mechanism of furosemide response, rather than measuring secretin's pharmacokinetic parameters. |
| popPK | Knuchel_1989 | relevant | 8 | 3 | Reports secretin half-life (5 min) in rats but lacks volume/clearance parameters and compartmental model details in the provided text. |
| popPK | Kountouras_1996 | irrelevant | 0 | 0 | The study focuses on the biliary transport of urate, and secretin is used as a choleretic challenge agent rather than the subject drug for PK parameter estimation. |
| popPK | Lameire_1980 | irrelevant | 0 | 0 | The study uses secretin as a renal vasodilator/probe agent to study medullary hemodynamics and natriuresis, not to characterize the pharmacokinetic parameters (CL, V, ka, etc.) of secretin itself. |
| popPK | Larsen_1978 | irrelevant | 1 | 0 | The study measures bile flow and erythritol clearance as endpoints for secretin's physiological effect, not the pharmacokinetic disposition (clearance, volume, half-life) of the secretin molecule itself. |
| popPK | Le_1981 | irrelevant | 0 | 0 | The paper studies troleandomycin effects on bile secretion in rats and does not involve secretin_porcine pharmacokinetics. |
| popPK | Levy_1975 | irrelevant | 0 | 0 | The study focuses on renal physiology (GFR) and uses secretin as a comparator agent, providing no pharmacokinetic parameters (CL, V, ka, etc.) for secretin. |
| popPK | Lewis_1982 | irrelevant | 0 | 0 | The study measures biliary clearance of [14C]erythritol and [3H]inulin to assess bile flow, not the systemic pharmacokinetic parameters (CL, V, ka) of the drug secretin itself. |
| popPK | Limlomwongse_1979 | irrelevant | 0 | 0 | The study investigates capsaicin's effect on gastric acid secretion in rats, using secretin only as a secondary comparative agent for inhibition, with no pharmacokinetic parameters (CL, V, t1/2) reported for secretin. |
| popPK | Macarol_1970 | irrelevant | 0 | 0 | The paper studies hydrocortisone in dogs, with no report of secretin_porcine PK parameters. |
| popPK | Nakanishi_1977 | irrelevant | 0 | 0 | The study examines renal hemodynamics and physiology in dogs, not the pharmacokinetic parameters (CL, Vd, etc.) of the drug secretin. |
| popPK | Nicholls_1979 | irrelevant | 0 | 0 | The study focuses on biliary physiology (mannitol clearance) in dogs, with secretin used as a choleretic stimulus rather than as the subject drug for pharmacokinetic profiling. |
| popPK | Noda_1990 | irrelevant | 0 | 0 | The study investigates the pancreatic excretion of trimethadione and dimethadione in dogs, using secretin only as a stimulant for pancreatic juice collection, not as the subject drug for pharmacokinetic analysis. |
| popPK | Noguchi_1991 | irrelevant | 0 | 0 | The study measures serum concentrations of secretin as a biomarker of pancreatic function, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Pappas_1985 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Peptide YY, while secretin is used only as a secretagogue/co-administered agent, not as the subject drug. |
| popPK | Patak_1979 | irrelevant | 0 | 0 | The study investigates renal physiology and the protective effects of various agents on norepinephrine-induced renal failure; secretin is used only as a comparator agent, and no pharmacokinetic parameters are reported. |
| popPK | Patel_1995 | irrelevant | 0 | 0 | The study investigates pancreatic blood flow and exocrine secretion in cats using secretin as a stimulant, rather than measuring the pharmacokinetic parameters (clearance, volume, half-life) of secretin itself. |
| popPK | Patel_1999 | irrelevant | 0 | 0 | The study uses secretin as a physiological stimulant to measure pancreatic blood flow and pH in a feline model of chronic pancreatitis, and does not report pharmacokinetic parameters for secretin itself. |
| popPK | Pratt_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of peptide effects on pineal cell cultures, not a pharmacokinetic study of secretin_porcine disposition. |
| popPK | Rayford_1976 | irrelevant | 1 | 0 | The paper describes the development and validation of a radioimmunoassay for measuring secretin levels, not a pharmacokinetic study of secretin dosing (no clearance, volume, or half-life parameters for an administered dose are reported). |
| popPK | Reber_1999 | irrelevant | 0 | 0 | The study uses secretin as a diagnostic/physiological stimulant to measure pancreatic blood flow and pH, rather than reporting pharmacokinetic parameters for secretin itself. |
| popPK | Robberecht_1998 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study investigating receptor subtypes using secretin as an agonist, not a pharmacokinetic study. |
| popPK | Rusnak_1988 | irrelevant | 0 | 0 | The paper reports surgical outcomes for pancreas divisum and does not contain any pharmacokinetic data or parameters for secretin. |
| popPK | Russell_1975 | irrelevant | 0 | 0 | This study examines the choleretic (bile secretion) mechanisms of secretin, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Strasberg_1975 | irrelevant | 0 | 0 | The study focuses on bile flow components in rhesus monkeys using secretin as a stimulus, not on the pharmacokinetic parameters (CL, V, etc.) of secretin_porcine. |
| popPK | Strasberg_1982 | irrelevant | 0 | 0 | The study measures [14C]erythritol clearance in baboons to assess bile flow; secretin is only used as a stimulus to compare its effect on bile flow, not as the subject drug for PK modeling. |
| popPK | Suzuki_1993 | irrelevant | 0 | 0 | The study investigates the effect of naloxone on gastric functions and mentions secretin concentrations only to state that naloxone had no effect on them; it does not report pharmacokinetic parameters for secretin. |
| popPK | Talukdar_2014 | irrelevant | 0 | 0 | The paper is a review of endoscopic therapy for chronic pancreatitis and does not report any pharmacokinetic parameters for secretin_porcine. |
| popPK | Taylor_1979 | irrelevant | 0 | 0 | The study investigates pancreatic polypeptide (PP) metabolism, not secretin pharmacokinetics, despite secretin being used as a co-stimulant. |
| popPK | Tsimmerman_1997 | irrelevant | 0 | 0 | The paper is a clinical diagnostic study evaluating functional assessment methods for pancreatic exocrine secretion, and it does not report pharmacokinetic parameters (CL, V, ka, t1/2) for secretin. |
| popPK | Tsukamoto_1992 | irrelevant | 0 | 0 | The study investigates duodenal alkaline secretion and mucosal blood flow, not the pharmacokinetic disposition parameters (CL, V, t1/2, ka) of secretin. |
| popPK | Van_1989 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding and functional assay focusing on VIP, where porcine secretin is only mentioned as a comparator peptide with low potency, providing no pharmacokinetic disposition parameters. |
| popPK | Veel_1990 | irrelevant | 0 | 0 | The study is a mechanistic investigation of colchicine's effect on secretin-stimulated bicarbonate secretion in pigs, reporting no pharmacokinetic parameters (CL, V, etc.) for secretin. |
| popPK | Veel_1990_2 | irrelevant | 0 | 0 | The study investigates the mechanism of secretin's action on bile duct cells (cellular physiology/morphology) rather than reporting pharmacokinetic disposition parameters (CL, V, t1/2) for secretin. |
| popPK | Veel_1991 | irrelevant | 0 | 0 | The study investigates the hepatic effects of intravenous bilirubin infusion in pigs, and secretin is mentioned only as a physiological factor (secretin-dependent bile secretion) that was unaffected, not as the subject drug for PK parameter estimation. |
| popPK | Vessey_2005 | irrelevant | 0 | 0 | The study investigates the physiological effect of secretin on ocular growth in chicks, not its pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Waldum_1980 | irrelevant | 0 | 0 | The study investigates renal physiology (GFR, RPF, diuresis) in response to secretin, not the pharmacokinetic disposition parameters (CL, V, t1/2) of secretin itself. |
| popPK | Waldum_1980_2 | irrelevant | 0 | 0 | The study investigates the physiological diuretic effect of secretin, not its pharmacokinetic parameters (CL, V, ka). |
| popPK | Wheeler_1972 | irrelevant | 0 | 0 | The study investigates biliary excretion of lipids (lecithin and cholesterol) and secretin acts only as a choleretic agent, not as the subject of pharmacokinetic analysis. |
| popPK | Wood_1977 | irrelevant | 0 | 0 | The study focuses on biliary secretory physiology and bile flow in monkeys using taurocholate and secretin as secretagogues, rather than reporting pharmacokinetic parameters (CL, Vd, etc.) for secretin_porcine itself. |
| popPK | Yanaihara_1977 | irrelevant | 0 | 0 | The paper reports on the synthesis, immunological properties, and exocrine pancreatic secretory response of secretin analogs, not pharmacokinetic disposition parameters (CL, V, t1/2). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsecretin_porcine%5D&amp;body=Drug%3A%20secretin_porcine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_secretin_porcine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 18:38 UTC</sub>
