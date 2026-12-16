<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Lasiocarpine&quot;}]"></div>

# Lasiocarpine

- **generic name:** Lasiocarpine
- **T3DB:** [T3D4078](http://www.t3db.ca/toxins/T3D4078) · **PubChem:** [CID 6321388](https://pubchem.ncbi.nlm.nih.gov/compound/6321388)

## About

Lasiocarpine is a pyrrolizidine alkaloid that is found in the seeds of Heliotropium lasiocarpum, Heliotropium europaeum, and several other plant species, all members of the family Boraginaceae. Lasiocarpine is carcinogenic and leads to hepatocellular tumors and hematopoietic tumors in rats.

- **Category:** Plant Toxin, Natural Toxin
- **Sources and uses:** Lasiocarpine is a pyrrolizidine alkaloid that is found in the seeds of Heliotropium lasiocarpum, Heliotropium europaeum, and several other plant species, all members of the family Boraginaceae.
- **Mechanism of toxicity:** Lasiocarpine is toxic to liver cells but not to lung cells, which is unable to metabolize the pyrrolizidine alkaloids to pyrroles. The application of lasiocarpine to human liver cells in culture is followed by inhibition of DNA, RNA and protein synthesis; vacuolation of the cells, the prevention of mitosis and the formation of giant cells (“megalocytes”). …
- **Carcinogenicity:** IARC group 2B, possibly carcinogenic to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4078">T3DB T3D4078</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 303-34-4</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Lasiocarpine N-oxide | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Lehmann_2025_reference](drugs/toxin_lasiocarpine/Lasiocarpine_Lehmann2025_reference.md) | — | 1-compartment (no model) | 0 | Lehmann A et al., Characterization of Lipophilicity and B…, Planta medica (2025) | [10.1055/a-2523-3987](https://doi.org/10.1055/a-2523-3987) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Lin_2023_reference](drugs/toxin_lasiocarpine/Lasiocarpine_Lin2023_reference.md) | — | 1-compartment (no model) | 0 | Lin F et al., Comparative Pharmacokinetic Study of Tw…, Planta medica (2023) | [10.1055/a-1915-5456](https://doi.org/10.1055/a-1915-5456) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">in vitro</span> | [Li_2020_MN](drugs/toxin_lasiocarpine/pd_Li_2020_MN.md) | micronuclei ← lasiocarpine · stimulation effect | — | Li X et al., Evaluation of pyrrolizidine alkaloid-in…, Food and chemical toxicolog… (2020) | [10.1016/j.fct.2020.111662](https://doi.org/10.1016/j.fct.2020.111662) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 20:23 | 12:56 | 0/2/0 | 1/0/0 | 0/0/0 | 185,747/50,832 | einfracz / qwen3.8-27b | 8 | 1/5 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 30 matched, 30 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lin_2023.pdf` | Lin F et al., Comparative Pharmacokinetic Study of Tw…, Planta medica (2023) | popPK | 10 | [10.1055/a-1915-5456](https://doi.org/10.1055/a-1915-5456) | [36170857](https://pubmed.ncbi.nlm.nih.gov/36170857) | The paper reports quantitative pharmacokinetic parameters (AUC, Cmax, absolute oral bioavailability) for lasiocarpine in rats, with specific numeric values provided in the abstract. |
| `Ning_2019.pdf` | Ning J et al., Role of toxicokinetics and alternative…, Food and chemical toxicolog… (2019) | popPK | 10 | [10.1016/j.fct.2019.110572](https://doi.org/10.1016/j.fct.2019.110572) | [31185270](https://pubmed.ncbi.nlm.nih.gov/31185270) | The paper describes the development and use of PBK models for lasiocarpine in rat and human, but specific numeric parameter values are not present in the provided text. |

<sub>queue written 2026-12-07 20:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Buchmueller_2022_2 | not_relevant | 0 | 0 | The paper investigates the genotoxic and cytotoxic effects of pyrrolizidine alkaloids based on their chemical structure, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of lasiocarpine. |
| popPK | Dubreil_2024 | irrelevant | 0 | 0 | The paper is an in vitro cytotoxicity and metabolomics study focusing on dose-response and mode of action, with no quantitative toxicokinetic parameters (such as clearance, half-life, or partition coefficients) reported for lasiocarpine. |
| PGx | Ebmeyer_2019 | not_relevant | 2 | 5 | The study compares species (rat vs human) and demonstrates CYP3A4-mediated genotoxicity, but does not report genetic variants (polymorphisms) or genotype-based differences in pharmacokinetic/pharmacodynamic parameters. |
| PGx | Fashe_2015 | not_relevant | 0 | 0 | The study examines species-specific differences in in vitro metabolism, not the effect of human gene variants (pharmacogenomics) on PK or PD parameters. |
| PGx | Fashe_2015_2 | not_relevant | 0 | 0 | The paper describes in silico prediction of CYP3A4 oxidation sites for pyrrolizidine alkaloids and does not report any human genetic variants, genotypes, or phenotypes affecting PK/PD parameters. |
| popPK | Gao_2020 | irrelevant | 2 | 0 | The paper reports relative potency factors and cytotoxicity outcomes in rat hepatocytes but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for lasiocarpine. |
| PGx | Geburek_2021 | not_relevant | 0 | 0 | The study investigates the metabolic profile of lasiocarpine in different cell lines but does not report a pharmacogenomic effect (gene variant/genotype) on a PK or PD parameter. |
| PGx | Haas_2023 | not_relevant | 2 | 0 | The study investigates transporter-mediated toxicity using pharmacological inhibitors, but does not report a pharmacogenomic effect of a specific gene variant on PK or PD parameters. |
| PGx | Hessel-Pras_2025 | not_relevant | 0 | 0 | The paper reports the mechanism of lasiocarpine-induced genotoxicity and cell cycle impairment via CYP3A4 metabolic activation, but does not investigate or report on the impact of specific gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters in a clinical or pharmacogenomic context. |
| PGx | Li_2020 | not_relevant | 2 | 3 | The study describes genotype-dependent metabolic activation (CYP3A4/5/7) leading to increased genotoxicity (micronuclei), which is a toxicological PD effect, but it does not report the pharmacokinetic or standard pharmacodynamic efficacy parameters of lasiocarpine as a therapeutic agent, nor does it provide a fitted effect size for a clinical PGx parameter. |
| PGx | Luckert_2018 | not_relevant | 0 | 0 | The paper investigates PXR activation by pyrrolizidine alkaloids (including lasiocarpine) as a mechanism of toxicity, not the pharmacogenomic modulation of lasiocarpine's own pharmacokinetic or pharmacodynamic parameters. |
| popPK | Ning_2019 | relevant | 10 | 0 | The paper describes the development and use of PBK models for lasiocarpine in rat and human, but specific numeric parameter values are not present in the provided text. |
| popPK | Suparmi_2020 | irrelevant | 1 | 1 | The paper focuses on the toxicokinetic modeling of monocrotaline, with lasiocarpine only appearing as a comparator substance; no specific kinetic parameters for lasiocarpine are reported in this text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blasiocarpine%5D&amp;body=Drug%3A%20lasiocarpine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_lasiocarpine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 20:13 UTC</sub>
