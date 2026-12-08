<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Azelaic Acid&quot;}]"></div>

# Azelaic Acid

- **generic name:** Azelaic Acid
- **T3DB:** [T3D4799](http://www.t3db.ca/toxins/T3D4799) · **DrugBank:** [DB00548](https://go.drugbank.com/drugs/DB00548) · **PubChem:** [CID 2266](https://pubchem.ncbi.nlm.nih.gov/compound/2266)
- **groups:** approved, investigational

## About

Azelaic acid is a saturated dicarboxylic acid found naturally in wheat, rye, and barley. It is a natural substance that is produced by Malassezia furfur (also known as Pityrosporum ovale), a yeast that lives on normal skin. It is effective against a number of skin conditions, such as mild to moderate acne, when applied topically in a cream formulation of 20%. …

- **Category:** Drug, Food Toxin, Natural Toxin, Plant Toxin
- **Route of exposure:** approximately 4% of the topically applied azelaic acid is systemically absorbed.
- **Sources and uses:** For the topical treatment of mild-to-moderate inflammatory acne vulgaris.
- **Mechanism of toxicity:** The exact mechanism of action of azelaic acid is not known. It is thought that azelaic acid manifests its antibacterial effects by inhibiting the synthesis of cellular protein in anaerobic and aerobic bacteria, especially <i>Staphylococcus epidermidis</i> and <i>Propionibacterium acnes</i>. In aerobic bacteria, azelaic acid reversibly inhibits several oxidoreductive enzymes including tyrosinase, mitochondrial enzymes of the respiratory chain, thioredoxin reductase, 5-alpha-reductase, and DNA polymerases. …
- **Acute toxicity:** Oral LD50 in rat: >5 g/kg
- **Detected in:** blood, breast milk, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4799">T3DB T3D4799</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 123-99-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:48131">ChEBI 48131</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| azelaic acid (azelaic_acid) | parent | 188.223 | C9H16O4 | PubChem | [2266](https://pubchem.ncbi.nlm.nih.gov/compound/2266) | Bertuzzi_1991 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Bertuzzi_1991_reference](drugs/toxin_azelaic_acid/AzelaicAcid_Bertuzzi1991_reference.md) | held back | 1-compartment, IV | 2 | Bertuzzi A et al., Pharmacokinetic analysis of azelaic aci…, Clinical pharmacokinetics (1991) | [10.2165/00003088-199120050-00005](https://doi.org/10.2165/00003088-199120050-00005) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Zaffaroni_1990_antiproliferative_effect](drugs/toxin_azelaic_acid/pd_Zaffaroni_1990_antiproliferative_effect.md) | antiproliferative effect ← azelaic acid · inhibition effect | — | Zaffaroni N et al., Cytotoxic activity of azelaic acid agai…, Anticancer research (1990) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=azelaic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | liver | `SRD5A1` inhibitor | DrugBank actor |
| — | prostate gland | `SRD5A1` inhibitor, `SRD5A2` inhibitor | DrugBank actor |
| — | skin | `SRD5A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: AKR1D1 (inhibitor), SRD5A3 (inhibitor), TYR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 14:46 | 9:51 | 1/0/0 | 1/0/0 | 0/0/0 | 220,746/22,854 | openai / gpt-6-luna | 10 | 0/8 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 36 matched, 36 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bertuzzi_1991.pdf` | Bertuzzi A et al., Pharmacokinetic analysis of azelaic aci…, Clinical pharmacokinetics (1991) | popPK | 10 | [10.2165/00003088-199120050-00005](https://doi.org/10.2165/00003088-199120050-00005) | [1908756](https://pubmed.ncbi.nlm.nih.gov/1908756) | Human pharmacokinetic parameters, including clearance, urinary excretion, and maximal cellular uptake, are reported numerically. |
| `Chen_2025.pdf` | Chen QQ et al., [Prediction of quality markers for coug…, Zhongguo Zhong yao za zhi =… (2025) | popPK | 8 | [10.19540/j.cnki.cjcmm.20241218.201](https://doi.org/10.19540/j.cnki.cjcmm.20241218.201) | [40350814](https://pubmed.ncbi.nlm.nih.gov/40350814) | Azelaic acid was included in pharmacokinetic analysis, but no numeric kinetic values are provided in the evidence. |
| `Hsieh_2012.pdf` | Hsieh PW et al., The co-drug of conjugated hydroquinone…, European journal of pharmac… (2012) | popPK | 8 | [10.1016/j.ejpb.2012.03.006](https://doi.org/10.1016/j.ejpb.2012.03.006) | [22469554](https://pubmed.ncbi.nlm.nih.gov/22469554) | Nude-mouse skin uptake and permeation of azelaic acid were studied, but only relative uptake and log P values are shown, not absolute kinetic values. |

<sub>queue written 2026-12-06 14:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Anwar_2025 | not_relevant | 0 | 0 | The paper studies salinity-related metabolite changes in rice, not a gene variant or phenotype effect on azelaic acid pharmacokinetics or pharmacodynamics. |
| popPK | Chen_2025 | relevant | 8 | 0 | Azelaic acid was included in pharmacokinetic analysis, but no numeric kinetic values are provided in the evidence. |
| popPK | Ebbelaar_2018 | irrelevant | 0 | 0 | Azelaic acid is only a comparator treatment; the review reports no toxicokinetic parameters. |
| popPK | Erbil_2007 | irrelevant | 0 | 0 | Azelaic acid is a topical treatment, and the study reports clinical outcomes but no kinetic parameters. |
| popPK | Fabbrocini_2022 | irrelevant | 0 | 0 | The study reports acne-treatment outcomes for a topical product containing azelaic acid, but no toxicokinetic parameters. |
| popPK | Fallen_2012 | irrelevant | 0 | 0 | This review mentions azelaic acid as a rosacea treatment but reports no toxicokinetic parameters or numeric values. |
| popPK | Furuishi_2024 | irrelevant | 0 | 0 | Azelaic acid is an ionic-liquid component; the reported permeation fluxes are for flurbiprofen, not azelaic acid. |
| popPK | Hsieh_2012 | relevant | 8 | 3 | Nude-mouse skin uptake and permeation of azelaic acid were studied, but only relative uptake and log P values are shown, not absolute kinetic values. |
| popPK | Husein-ElAhmed_2020 | irrelevant | 0 | 0 | This systematic review compares treatment efficacy and quality of life, but reports no toxicokinetic parameters for azelaic acid. |
| popPK | Ji_2026 | irrelevant | 1 | 0 | This is a review with no numeric azelaic-acid kinetic values in the provided evidence. |
| popPK | Jin_2024 | relevant | 9 | 1 | Azelaic-acid uptake kinetics and Km are studied, but their numeric results are not readable here and appear to be in figures not provided. |
| popPK | Krautheim_2003 | irrelevant | 1 | 0 | This review provides no quantitative azelaic acid kinetic parameters. |
| popPK | Luhaibi_2023 | irrelevant | 2 | 8 | Numeric azelaic-acid flux values are reported for diffusion through polyamide membranes, not biological toxicokinetics. |
| popPK | Matsubara_2017 | relevant | 9 | 0 | Azelaic acid was measured in rat plasma, but its specific numeric kinetic values are not readable in the supplied evidence. |
| popPK | Qing_2026 | irrelevant | 0 | 0 | Azelaic acid is a co-treatment, and the paper reports clinical outcomes but no toxicokinetic parameters. |
| popPK | Sauer_2023 | irrelevant | 2 | 8 | This review reports cited AZA absorption of 3–8% but presents no original kinetic data. |
| PGx | Wu_2013 | not_relevant | 0 | 0 | The study measures endogenous azelaic acid levels in maize during virus infection, not a pharmacogenomic effect on a drug PK or PD parameter. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazelaic_acid%5D&amp;body=Drug%3A%20azelaic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_azelaic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 14:42 UTC</sub>
