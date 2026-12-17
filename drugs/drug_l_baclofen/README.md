<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L-Baclofen&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;LBaclofen_He2014_reference&quot;,&quot;label&quot;:&quot;He_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_l_baclofen/LBaclofen_He2014_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# L-Baclofen

- **generic name:** L-Baclofen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12098](https://go.drugbank.com/drugs/DB12098) · **PubChem:** [CID 44600](https://pubchem.ncbi.nlm.nih.gov/compound/44600)
- **molar mass:** 213.66 g/mol (C10H12ClNO2) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| baclofen | metabolite | 213.661 | C10H12ClNO2 | PubChem | [2284](https://pubchem.ncbi.nlm.nih.gov/compound/2284) | He_2014 |
| l_baclofen (l-baclofen) | metabolite | 213.66 | C10H12ClNO2 | DrugBank | [44600](https://pubchem.ncbi.nlm.nih.gov/compound/44600) | He_2014, Wanika_2026 |

## Start here

> **He_2014_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> pediatric patients with cerebral palsy. [Run it in the simulator](drugs/drug_l_baclofen/LBaclofen_He2014_reference.md?tab=Simulation) · [record](drugs/drug_l_baclofen/LBaclofen_He2014_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [He_2014_reference](drugs/drug_l_baclofen/LBaclofen_He2014_reference.md) | ▶ model + simulator | 1-compartment, oral | 4 | He Y et al., Population pharmacokinetics of oral bac…, The Journal of pediatrics (2014) | [10.1016/j.jpeds.2014.01.029](https://doi.org/10.1016/j.jpeds.2014.01.029) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wanika_2026_reference](drugs/drug_l_baclofen/LBaclofen_Wanika2026_reference.md) | held back | 1-compartment, oral | 5 | Wanika L et al., The 95% CDIRAs, a Credible Interval Bas…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70326](https://doi.org/10.1002/psp4.70326) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Bräm_2026_reference](drugs/drug_l_baclofen/LBaclofen_Brm2026_reference.md) | — | 1-compartment (no model) | 0 | Bräm DS et al., Automated Pharmacometric Model Developm…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70285](https://doi.org/10.1002/psp4.70285) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 13:48 | 31:05 | 2/1/0 | 0/0/0 | 0/0/0 | 782,138/62,449 | einfracz / qwen3.8-27b | 25 | 3/22 | 25/0 | 0 |

## Coverage

- **PubMed hits:** 11067 matched, 48 returned
- **screened:** 23  ·  **relevant:** 1
- **records:** 3  ·  extracted 2  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `He_2014.pdf` | He Y et al., Population pharmacokinetics of oral bac…, The Journal of pediatrics (2014) | popPK | 10 | [10.1016/j.jpeds.2014.01.029](https://doi.org/10.1016/j.jpeds.2014.01.029) | [24607242](https://pubmed.ncbi.nlm.nih.gov/24607242) | The paper reports a population PK model for oral baclofen in pediatric patients with quantitative values for clearance, volume, and half-life directly in the abstract. |

<sub>queue written 2026-12-15 13:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper is a methodological study on automated pharmacometric model development using neural ODEs, applying the method to neonatal weight, simulated generic PK data, and warfarin, with no mention of l_baclofen. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, not l_baclofen. |
| popPK | Clements_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for belantamab mafodotin, not l_baclofen. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for lamivudine (3TC), not l_baclofen. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on AI tools in pharmaceutical science and does not report any pharmacokinetic parameters for l_baclofen. |
| popPK | Du_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of ticagrelor, not l_baclofen. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for atomoxetine, not l_baclofen. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for bedaquiline and clarithromycin in zebrafish, not for l_baclofen. |
| popPK | Franchitto_2018 | irrelevant | 2 | 1 | This is a clinical review of baclofen overdose management that cites general pharmacokinetic ranges (half-life, volume of distribution) from other sources rather than reporting original quantitative PK parameters or a population PK model. |
| popPK | Hanke_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of iclepertin, not l_baclofen. |
| popPK | He_2020 | irrelevant | 2 | 0 | The paper is a bioanalytical method validation study that reports concentration ranges but does not provide quantitative pharmacokinetic parameters (CL, V, ka) or a compartmental model for l_baclofen. |
| popPK | Hoeben_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for calaspargase pegol (CalPEG), not l_baclofen. |
| popPK | Howe_1987 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiological study of baclofen's mechanism of action on rat neocortical neurons, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lorlatinib, not l_baclofen. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for rivaroxaban, not l_baclofen. |
| popPK | Karla_1999 | irrelevant | 0 | 0 | The paper reports in vitro pharmacological binding and functional data for baclofen homologues, not pharmacokinetic disposition parameters for l_baclofen. |
| popPK | Karlsen_2026 | irrelevant | 0 | 0 | The paper describes a general benchmarking framework for population PK methods and does not report specific quantitative disposition parameters for l_baclofen. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin, not l_baclofen. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for PF-06804103, not l_baclofen. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for osimertinib, not l_baclofen. |
| popPK | Lingenhoehl_1999 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of GHB at GABA(B) receptors using Xenopus oocytes, with no pharmacokinetic parameters for l-baclofen reported. |
| popPK | Mandema_1992 | irrelevant | 2 | 0 | The study focuses on pharmacodynamics (EEG effects) and effect-site equilibration kinetics (BET50) rather than reporting standard disposition parameters like clearance or volume of distribution for the drug. |
| popPK | Ong_1993 | irrelevant | 0 | 0 | The paper is a pharmacological study on GABAB receptor agonism in brain slices and ileum, not a pharmacokinetic study, and does not report disposition parameters for l-baclofen. |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of elafibranor and its metabolite GFT1007, not l_baclofen. |
| popPK | Parnas_1999 | irrelevant | 0 | 0 | The study is an in-vitro/in-vivo pharmacological investigation of GABAB receptor function in crayfish, not a pharmacokinetic study of l-baclofen. |
| popPK | Sanchez-Ponce_2012 | relevant | 8 | 4 | The study reports pharmacokinetic parameters (half-life, clearance, AUC ratios) for baclofen enantiomers in humans, but specific numeric values for CL and V are likely in Table 2 which is not fully provided in the text. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ocrelizumab, not l_baclofen. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for 5-fluorouracil (5-FU), not l_baclofen. |
| popPK | Vicente_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for infliximab, not l_baclofen. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a population pharmacokinetic review of polymyxin B, not l_baclofen. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for voriconazole, not l_baclofen. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The study uses simulated data from a generic Monolix demo project (Oral1) to demonstrate uncertainty quantification metrics, not pharmacokinetic data for l_baclofen. |
| popPK | Xajil-Ramos_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for tacrolimus, not l_baclofen. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics, not l_baclofen. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not report quantitative PK parameters for l_baclofen. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for linezolid, not l_baclofen. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic parameters for mycophenolic acid (MPA), not l_baclofen. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_baclofen%5D&amp;body=Drug%3A%20l_baclofen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_l_baclofen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 13:46 UTC</sub>
