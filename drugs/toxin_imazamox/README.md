<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Imazamox&quot;}]"></div>

# Imazamox

- **generic name:** Imazamox
- **T3DB:** [T3D3861](http://www.t3db.ca/toxins/T3D3861) · **PubChem:** [CID 86137](https://pubchem.ncbi.nlm.nih.gov/compound/86137)

## About

Imazamox is a member of the imidazolinone class of herbicides. It is registered for post-emergence control of broadleaf weeds and grass in alfalfa, edible legumes and soybeans. It is a systemic herbicide that moves throughout the plant tissue and prevents plants from producing an essential enzyme, acetolactate synthase (ALS), which is not found in animals. …

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3861">T3DB T3D3861</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 114311-32-9</small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="other animal" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Heine_2015_reference](drugs/toxin_imazamox/Imazamox_Heine2015_reference.md) | — | 1-compartment (no model) | 0 | Heine S et al., Mechanistic modelling of toxicokinetic…, Chemosphere (2015) | [10.1016/j.chemosphere.2014.07.065](https://doi.org/10.1016/j.chemosphere.2014.07.065) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 09:55 | 13:05 | 0/1/0 | 0/0/0 | 0/0/0 | 195,106/5,999 | einfracz / qwen3.8-27b | 19 | 2/6 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 91 matched, 59 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Heine_2015.pdf` | Heine S et al., Mechanistic modelling of toxicokinetic…, Chemosphere (2015) | popPK | 9 | [10.1016/j.chemosphere.2014.07.065](https://doi.org/10.1016/j.chemosphere.2014.07.065) | [25129053](https://pubmed.ncbi.nlm.nih.gov/25129053) | The paper develops a mechanistic PBTK model for imazamox in *Myriophyllum spicatum* and determines specific cuticular permeability and partition coefficients, but the exact numeric values are not explicitly listed in the provided text excerpt. |
| `Bovenzi_1999.pdf` | Bovenzi M, [The hand-arm vibration syndrome: (I) t…, La Medicina del lavoro (1999) | pd | 5 |  | [10522106](https://www.ncbi.nlm.nih.gov/pubmed/10522106) | metadata signals extractable PD data (exposure-response) |
| `Chambers_2010.pdf` | Chambers DB, Thoron and decay products, beyond UNSCE…, Radiation protection dosime… (2010) | pd | 5 | [10.1093/rpd/ncq224](https://doi.org/10.1093/rpd/ncq224) | [20966204](https://www.ncbi.nlm.nih.gov/pubmed/20966204) | metadata signals extractable PD data (exposure-response) |
| `Gemne_1994.pdf` | Gemne G, Where is the research frontier for hand…, Scandinavian journal of wor… (1994) | pd | 5 |  | [7846497](https://www.ncbi.nlm.nih.gov/pubmed/7846497) | metadata signals extractable PD data (exposure-response) |
| `Hackert_2012.pdf` | Hackert VH et al., Q fever: single-point source outbreak w…, Clinical infectious disease… (2012) | pd | 5 | [10.1093/cid/cis734](https://doi.org/10.1093/cid/cis734) | [22918992](https://www.ncbi.nlm.nih.gov/pubmed/22918992) | metadata signals extractable PD data (exposure-response) |
| `Tsatsakis_2021.pdf` | Tsatsakis A et al., Detrimental effects of 6 months exposur…, Food and chemical toxicolog… (2021) | pgx | 7 | [10.1016/j.fct.2021.112188](https://doi.org/10.1016/j.fct.2021.112188) | [33836210](https://www.ncbi.nlm.nih.gov/pubmed/33836210) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-06 09:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bovenzi_1998 | irrelevant | 0 | 0 | The paper is an epidemiological review of hand-arm vibration syndrome and contains no data regarding imazamox. |
| popPK | Bovenzi_1999 | irrelevant | 0 | 0 | The paper discusses hand-arm vibration syndrome and exposure limits, with no mention of imazamox or any toxicokinetic parameters. |
| popPK | Chambers_2010 | irrelevant | 0 | 0 | The paper concerns thoron and radon dosimetry, with no mention of imazamox or its toxicokinetic parameters. |
| PGx | Domínguez-Mendez_2017 | not_relevant | 0 | 0 | The paper concerns agronomic herbicide resistance in wheat crops, not human pharmacogenomics. |
| popPK | Eriksson_2024 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics and effects of UV-327, not imazamox. |
| popPK | Gemne_1994 | irrelevant | 0 | 0 | The paper discusses hand-arm vibration research and white finger pathogenesis, containing no kinetic parameters or data for imazamox. |
| popPK | Gemne_1996 | irrelevant | 0 | 0 | The paper discusses vibration-induced white finger risk models and does not contain any data or parameters for the substance imazamox. |
| popPK | Göen_2011 | irrelevant | 0 | 0 | The paper investigates phthalate metabolites in humans and does not contain any data or parameters for imazamox. |
| popPK | Hackert_2012 | irrelevant | 0 | 0 | The paper describes a Q-fever (Coxiella burnetii) outbreak and epidemiological transmission patterns, containing no data on the herbicide imazamox. |
| PGx | Kingsbury_2027 | not_relevant | 0 | 0 | The paper investigates Campylobacter contamination in broiler chicken sheds, which is completely unrelated to the pharmacogenomics or pharmacokinetics/pharmacodynamics of imazamox. |
| popPK | Klaschka_2009 | irrelevant | 0 | 0 | The paper discusses infochemical effects in aquatic organisms and does not report any toxicokinetic parameters for imazamox. |
| popPK | Knacker_1995 | irrelevant | 0 | 0 | The paper focuses on ecotoxicological classification (aquatic toxicity, biodegradability, partition coefficients) for a sample of chemicals, not toxicokinetic parameters (half-life, clearance, etc.) for imazamox. |
| popPK | Liao_2023 | irrelevant | 0 | 0 | The paper is a mini-review of chlorinated paraffins in humans and does not contain any kinetic data for imazamox. |
| PGx | Milani_2023 | not_relevant | 0 | 0 | The paper reports herbicide resistance mechanisms in weeds (Amaranthus hybridus) and does not investigate human pharmacogenomics or the pharmacokinetic/pharmacodynamic parameters of imazamox in humans. |
| PGx | Panozzo_2017 | not_relevant | 0 | 0 | The paper investigates target-site resistance to imazamox but does not report pharmacokinetic or pharmacodynamic parameters like clearance, half-life, or dose-response curves modified by genotype in a pharmacogenomic context. |
| PGx | Papapanagiotou_2025 | not_relevant | 0 | 0 | The paper focuses on weed herbicide resistance mechanisms in plants, not human pharmacogenomics or the PK/PD parameters of imazamox in a clinical or physiological context. |
| popPK | Pirow_2024 | irrelevant | 0 | 0 | The paper focuses on di-n-hexyl phthalate (DnHexP) and its metabolite, not imazamox; imazamox is not mentioned or studied. |
| popPK | Sonne_2023 | irrelevant | 0 | 0 | The paper is a policy opinion piece regarding PFAS regulation and contains no data on imazamox or any toxicokinetic parameters. |
| popPK | Tang_2025 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms and breeding in sorghum plants, containing no toxicokinetic parameters for imazamox in humans or animals. |
| popPK | Tranfo_2018 | irrelevant | 0 | 0 | The paper reports on phthalate exposure and does not contain any data for imazamox. |
| popPK | Tsai_2009 | irrelevant | 0 | 0 | The paper discusses perfluoro-n-alkanes and does not mention imazamox or provide any toxicokinetic parameters for it. |
| PGx | Tsatsakis_2021 | not_relevant | 0 | 0 | The study is a toxicology experiment in rats involving environmental pesticide exposure and vitamin deficiency, containing no pharmacogenomic analysis of imazamox pharmacokinetics or pharmacodynamics. |
| popPK | Verhaar_1994 | irrelevant | 0 | 0 | The paper discusses general QSAR models for aquatic toxicity and risk assessment of a list of chemicals, but does not report specific kinetic parameters (half-life, clearance, partition coefficients for disposition) for imazamox. |
| popPK | Wollin_2023 | irrelevant | 0 | 0 | The paper is a regulatory review of PFASs and does not contain any toxicokinetic data for imazamox. |
| PGx | van_2022 | not_relevant | 0 | 0 | The paper discusses IVDR software development guidelines and mentions tacrolimus only as a generic example for PK calculation, with no data on imazamox or pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bimazamox%5D&amp;body=Drug%3A%20imazamox%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_imazamox%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 09:54 UTC</sub>
