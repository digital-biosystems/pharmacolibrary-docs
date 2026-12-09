<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06B&quot;,&quot;href&quot;:&quot;atc/N06B.md&quot;},{&quot;label&quot;:&quot;vinpocetine&quot;}]"></div>

# vinpocetine

- **generic name:** vinpocetine
- **ATC codes:** `N06BX18`
- **DrugBank:** [DB12131](https://go.drugbank.com/drugs/DB12131) · **PubChem:** [CID 443955](https://pubchem.ncbi.nlm.nih.gov/compound/443955)
- **molar mass:** 350.462 g/mol (C22H26N2O2) — DrugBank
- **groups:** investigational

## About

Vinpocetine is a psychostimulant and nootropic drug used to treat vascular dementia. It is administered orally in tablet or solution form. The drug is currently classified as investigational.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q420288](https://www.wikidata.org/wiki/Q420288), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vinpocetine | parent | 350.462 | C22H26N2O2 | DrugBank | [443955](https://pubchem.ncbi.nlm.nih.gov/compound/443955) | Petric_2023, Petric_2024_PAGE, Vereczkey_1979, Vereczkey_1987, Vlase_2005, Yao_1994 |
| apovincaminic acid (AVA) (apovincaminic acid) | metabolite | 322.408 | C20H22N2O2 | PubChem | [160154](https://pubchem.ncbi.nlm.nih.gov/compound/160154) | Petric_2023, Petric_2024_PAGE, Vereczkey_1987, Vlase_2005 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Petric_2023_nlmixr2lib](drugs/drug_vinpocetine/Vinpocetine_Petric2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Petric Z et al., Clinical Pharmacology of Vinpocetine: P…, Pharmaceutics (2023) | [10.3390/pharmaceutics15102502](https://doi.org/10.3390/pharmaceutics15102502) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q290, Q69 — no SI value to build fr…</sub> | [↳ reference](drugs/drug_vinpocetine/Vinpocetine_Petric2023_reference.md) | — | 1-compartment (no model) | 9 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Tk0' 0.91 h ≠ Q4…</sub> | [Petric_2024_PAGE_reference](drugs/drug_vinpocetine/Vinpocetine_Petric2024_reference.md) | — | 2-compartment (no model) | 4 | Zvonimir Petric et al., Population Pharmacokinetic Model of Apo…, PAGE (2024) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Vereczkey_1979_reference](drugs/drug_vinpocetine/Vinpocetine_Vereczkey1979_reference.md) | — | 1-compartment (no model) | 4 | Vereczkey L et al., Pharmacokinetics of vinpocetine in huma…, Arzneimittel-Forschung (1979) | — |
| <span class="pk-rf" hidden data-species="dog" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Vereczkey_1987_reference](drugs/drug_vinpocetine/Vinpocetine_Vereczkey1987_reference.md) | — | parent + metabolite (no model) | 3 | Vereczkey L et al., Pharmacokinetics of apovincaminic acid…, Polish journal of pharmacol… (1987) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Vlase_2005_reference](drugs/drug_vinpocetine/Vinpocetine_Vlase2005_reference.md) | — | 1-compartment (no model) | 2 | Vlase L et al., Pharmacokinetics and comparative bioava…, Arzneimittel-Forschung (2005) | [10.1055/s-0031-1296915](https://doi.org/10.1055/s-0031-1296915) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Yao_1994_reference](drugs/drug_vinpocetine/Vinpocetine_Yao1994_reference.md) | — | 1-compartment (no model) | 1 | Yao JH et al., [Pharmacokinetics and disposition of vi…, Yao xue xue bao = Acta phar… (1994) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Manda_2015_CYP2D6](drugs/drug_vinpocetine/pd_Manda_2015_CYP2D6.md) | CYP2D6 inhibition (recombinant enzyme, AMMC substrate) ← vinpocetine · inhibition effect | — | Manda VK et al., Studies on Pharmacokinetic Drug Interac…, Medicines (Basel, Switzerla… (2015) | [10.3390/medicines2020093](https://doi.org/10.3390/medicines2020093) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Manda_2015_CYP2D6_HLM](drugs/drug_vinpocetine/pd_Manda_2015_CYP2D6_HLM.md) | CYP2D6 inhibition in HLM (dextromethorphan metabolism) ← vinpocetine · inhibition effect | — | Manda VK et al., Studies on Pharmacokinetic Drug Interac…, Medicines (Basel, Switzerla… (2015) | [10.3390/medicines2020093](https://doi.org/10.3390/medicines2020093) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Manda_2015_CYP3A4](drugs/drug_vinpocetine/pd_Manda_2015_CYP3A4.md) | CYP3A4 inhibition (recombinant enzyme, BFC substrate) ← vinpocetine · inhibition effect | — | Manda VK et al., Studies on Pharmacokinetic Drug Interac…, Medicines (Basel, Switzerla… (2015) | [10.3390/medicines2020093](https://doi.org/10.3390/medicines2020093) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Manda_2015_CYP3A4_HLM](drugs/drug_vinpocetine/pd_Manda_2015_CYP3A4_HLM.md) | CYP3A4 inhibition in HLM (testosterone 6β-hydroxylation) ← vinpocetine · inhibition effect | — | Manda VK et al., Studies on Pharmacokinetic Drug Interac…, Medicines (Basel, Switzerla… (2015) | [10.3390/medicines2020093](https://doi.org/10.3390/medicines2020093) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Manda_2015_P_gp](drugs/drug_vinpocetine/pd_Manda_2015_P_gp.md) | P-gp inhibition (calcein-AM uptake in hMDR1-MDCKII cells) ← vinpocetine · inhibition effect | — | Manda VK et al., Studies on Pharmacokinetic Drug Interac…, Medicines (Basel, Switzerla… (2015) | [10.3390/medicines2020093](https://doi.org/10.3390/medicines2020093) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vinpocetine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 07:34 | 0:38 | 5/2/0 | 5/0/0 | 0/0/0 | 9,914/6,468 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 7  ·  **relevant:** 5
- **records:** 7  ·  extracted 0  ·  needs review 5  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Petric_2024_PAGE.pdf` | Zvonimir Petric et al., Population Pharmacokinetic Model of Apo…, PAGE (2024) | popPK | 9 |  |  | The paper provides a complete population PK model for AVA (vinpocetine's active metabolite) with explicit numeric values for CL/F, V/F, and Q/F derived from human data. |

<sub>queue written 2026-12-07 07:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barbier_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of phosphodiesterase inhibitors on cat gastric smooth muscle, not a pharmacokinetic study. |
| PGx | Barbier_1995 | not_relevant | 0 | 0 | The paper reports pharmacological effects of vinpocetine in animal tissue but contains no information on human gene variants or genotypes. |
| popPK | Gonçalves_2009 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of PDE1 inhibition and vasorelaxation, not a pharmacokinetic study, and vinpocetine serves only as a comparator compound. |
| PGx | Gonçalves_2009 | not_relevant | 0 | 0 | The paper evaluates the pharmacological properties of dioclein compared to vinpocetine as PDE1 inhibitors, but contains no data on gene variants, genotypes, or pharmacogenomic effects on pharmacokinetics or pharmacodynamics. |
| popPK | Izzo_1998 | irrelevant | 0 | 0 | This is an in-vitro pharmacology study on guinea-pig ileum examining PDE inhibition, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Izzo_1998 | not_relevant | 0 | 0 | The paper studies the pharmacological effect of vinpocetine on guinea-pig ileum but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Kaneko_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NMDA receptor function and ligand binding using Xenopus oocytes and brain membranes, reporting no pharmacokinetic parameters. |
| PGx | Kaneko_1991 | not_relevant | 0 | 0 | The paper examines the pharmacological effects of vinpocetine on NMDA receptors in Xenopus oocytes but does not report any pharmacogenomic effects or changes in PK/PD parameters based on gene variants or genotypes. |
| popPK | Ma_2020 | relevant | 8 | 4 | The study reports pharmacokinetic parameters (bioavailability, DTI) for vinpocetine in rats, but specific clearance, volume, or half-life values are not explicitly listed in the provided evidence text. |
| PGx | Ma_2020 | not_relevant | 0 | 0 | The paper investigates the effect of a drug (borneol) on pharmacokinetics, not a genetic variant, genotype, or phenotype. |
| popPK | Manda_2015 | irrelevant | 1 | 1 | In-vitro study of vinpocetine's effects on CYPs, P-gp and PXR; no PK disposition parameters for vinpocetine itself (only cited bioavailability 6% and Cmax 60 ng/mL from another paper). |
| popPK | Marley_1992 | irrelevant | 0 | 0 | The paper studies cyclic AMP metabolism in bovine cells using vinpocetine as a PDE inhibitor tool compound, not its pharmacokinetics. |
| PGx | Marley_1992 | not_relevant | 0 | 0 | The paper studies PDE isozymes in cell culture and does not report any pharmacogenomic effect on the PK or PD parameters of vinpocetine. |
| popPK | Tomkinson_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of PDE inhibitors on isolated guinea-pig and rat ileum, reporting no pharmacokinetic parameters. |
| PGx | Tomkinson_1996 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of vinpocetine on isolated ileum contraction in animals but does not mention any gene variants, genotypes, or pharmacogenomic factors. |
| PGx | Vereczkey_1979 | not_relevant | 0 | 0 | The study describes general pharmacokinetics in volunteers but does not report any pharmacogenomic effects (gene variants) on PK parameters. |
| PGx | Vereczkey_1987 | not_relevant | 0 | 0 | The paper describes pharmacokinetics in a specific species (dogs) but does not report any genetic variants, genotypes, or phenotypes affecting these parameters. |
| popPK | Vlase_2005 | relevant | 10 | 3 | The study is a bioequivalence PK study of vinpocetine using its metabolite as the marker, but it only reports Cmax, AUC, and Tmax, lacking specific disposition parameters like CL, V, or half-life. |
| PGx | Vlase_2005 | not_relevant | 0 | 0 | The paper reports standard bioavailability and PK parameters in healthy volunteers without investigating any genetic variants or pharmacogenomic effects on vinpocetine. |
| popPK | Wu_2001 | irrelevant | 0 | 0 | The paper describes in-vitro electrophysiological mechanisms (channel conductance) in rat pituitary cells and contains no pharmacokinetic disposition parameters (CL, V, half-life, etc.). |
| PGx | Wu_2001 | not_relevant | 0 | 0 | The paper investigates the electrophysiological mechanism of vinpocetine in rat cells and contains no human genetic or pharmacogenomic data. |
| PGx | Yao_1994 | not_relevant | 0 | 0 | The study reports standard PK parameters in rats without investigating any gene variants or pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvinpocetine%5D&amp;body=Drug%3A%20vinpocetine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vinpocetine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 07:33 UTC</sub>
