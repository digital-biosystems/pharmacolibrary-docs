<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Protein hydrolysate&quot;}]"></div>

# Protein hydrolysate

- **generic name:** Protein hydrolysate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09356](https://go.drugbank.com/drugs/DB09356) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Hydrolyzed_protein">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| essential amino acids | metabolite | — (mass units only) | — | — | — | — |
| leucine | metabolite | — (mass units only) | — | — | — | — |
| total amino acids | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Farup_2016_high_dh](drugs/drug_protein_hydrolysate/ProteinHydrolysate_Farup2016_high_dh.md) | — | general linear (no model) | 3 | Farup J et al., Effect of degree of hydrolysis of whey…, SpringerPlus (2016) | [10.1186/s40064-016-1995-x](https://doi.org/10.1186/s40064-016-1995-x) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ low_dh](drugs/drug_protein_hydrolysate/ProteinHydrolysate_Farup2016_low_dh.md) | — | general linear (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ medium_dh](drugs/drug_protein_hydrolysate/ProteinHydrolysate_Farup2016_medium_dh.md) | — | general linear (no model) | 3 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Bjerknes_2024_IDPP_IV](drugs/drug_protein_hydrolysate/pd_Bjerknes_2024_IDPP_IV.md) | DPP-IV inhibition ← protein_hydrolysate · direct sigmoid Emax (Hill) effect | — | Bjerknes C et al., Glucoregulatory Properties of a Protein…, Marine drugs (2024) | [10.3390/md22040151](https://doi.org/10.3390/md22040151) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Poddar_2024_ACE_inhibition](drugs/drug_protein_hydrolysate/pd_Poddar_2024_ACE_inhibition.md) | ACE-inhibitory activity ← protein_hydrolysate · direct sigmoid Emax (Hill) effect | — | Poddar S et al., Angiotensin-Converting Enzyme and Renin…, International journal of mo… (2024) | [10.3390/ijms25137463](https://doi.org/10.3390/ijms25137463) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Poddar_2024_Renin_inhibition](drugs/drug_protein_hydrolysate/pd_Poddar_2024_Renin_inhibition.md) | Renin-inhibitory activity ← protein_hydrolysate · direct sigmoid Emax (Hill) effect | — | Poddar S et al., Angiotensin-Converting Enzyme and Renin…, International journal of mo… (2024) | [10.3390/ijms25137463](https://doi.org/10.3390/ijms25137463) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 00:59 | 46:26 | 0/3/0 | 3/0/0 | 0/0/0 | 1,405,716/80,079 | einfracz / qwen3.8-27b | 47 | 2/45 | 47/0 | 0 |

## Coverage

- **PubMed hits:** 292 matched, 108 returned
- **screened:** 45  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 0  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chandrasekaran_2023.pdf` | Chandrasekaran S et al., Germinated chickpea protein ficin hydro…, Food & function (2023) | pd | 4 | [10.1039/d3fo01408h](https://doi.org/10.1039/d3fo01408h) | [37646191](https://www.ncbi.nlm.nih.gov/pubmed/37646191) | metadata signals extractable PD data (IC50) |
| `Chel-Guerrero_2017.pdf` | Chel-Guerrero L et al., Evaluation of Hypotensive and Antihyper…, Journal of medicinal food (2017) | pd | 4 | [10.1089/jmf.2016.0080](https://doi.org/10.1089/jmf.2016.0080) | [27893308](https://www.ncbi.nlm.nih.gov/pubmed/27893308) | metadata signals extractable PD data (IC50) |
| `Chen_2023.pdf` | Chen B et al., Purification, Identification, and Mecha…, Journal of agricultural and… (2023) | pd | 4 | [10.1021/acs.jafc.2c08965](https://doi.org/10.1021/acs.jafc.2c08965) | [36892038](https://www.ncbi.nlm.nih.gov/pubmed/36892038) | metadata signals extractable PD data (EC50) |
| `Chi_2015.pdf` | Chi CF et al., Purification and characterization of th…, Food chemistry (2015) | pd | 4 | [10.1016/j.foodchem.2014.07.117](https://doi.org/10.1016/j.foodchem.2014.07.117) | [25172761](https://www.ncbi.nlm.nih.gov/pubmed/25172761) | metadata signals extractable PD data (EC50) |
| `Choi_2007.pdf` | Choi S et al., Identification of a protein hydrolysate…, American journal of physiol… (2007) | pd | 4 | [10.1152/ajpgi.00295.2006](https://doi.org/10.1152/ajpgi.00295.2006) | [16935853](https://www.ncbi.nlm.nih.gov/pubmed/16935853) | metadata signals extractable PD data (EC50) |
| `Dang_2019.pdf` | Dang Y et al., In Vitro and in Vivo Studies on the Ang…, Journal of agricultural and… (2019) | pd | 4 | [10.1021/acs.jafc.9b01137](https://doi.org/10.1021/acs.jafc.9b01137) | [31184153](https://www.ncbi.nlm.nih.gov/pubmed/31184153) | metadata signals extractable PD data (IC50) |
| `Fadimu_2023.pdf` | Fadimu GJ et al., Novel antihypertensive peptides from lu…, Food chemistry (2023) | pd | 4 | [10.1016/j.foodchem.2022.135082](https://doi.org/10.1016/j.foodchem.2022.135082) | [36493485](https://www.ncbi.nlm.nih.gov/pubmed/36493485) | metadata signals extractable PD data (IC50) |
| `G_2022.pdf` | G Yathisha U et al., Isolation and characterization of ACE-I…, Proteins (2022) | pd | 4 | [10.1002/prot.26291](https://doi.org/10.1002/prot.26291) | [34877713](https://www.ncbi.nlm.nih.gov/pubmed/34877713) | metadata signals extractable PD data (IC50) |
| `Gonzalez-de_2024.pdf` | Gonzalez-de la Rosa T et al., Production, characterisation, and biolo…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2024.139400](https://doi.org/10.1016/j.foodchem.2024.139400) | [38640536](https://www.ncbi.nlm.nih.gov/pubmed/38640536) | metadata signals extractable PD data (EC50) |
| `Hau_2025.pdf` | Hau EH et al., Oil palm leaf protein hydrolysate and i…, International journal of bi… (2025) | pd | 4 | [10.1016/j.ijbiomac.2024.138897](https://doi.org/10.1016/j.ijbiomac.2024.138897) | [39701231](https://www.ncbi.nlm.nih.gov/pubmed/39701231) | metadata signals extractable PD data (IC50) |
| `Ma_2021.pdf` | Ma K et al., Antihypertensive activity of the ACE-re…, Food & function (2021) | pd | 4 | [10.1039/d1fo01103k](https://doi.org/10.1039/d1fo01103k) | [34382048](https://www.ncbi.nlm.nih.gov/pubmed/34382048) | metadata signals extractable PD data (IC50) |
| `Martin_2015.pdf` | Martin M et al., Antihypertensive and cardioprotective e…, Acta physiologica (Oxford,… (2015) | pd | 4 | [10.1111/apha.12578](https://doi.org/10.1111/apha.12578) | [26297928](https://www.ncbi.nlm.nih.gov/pubmed/26297928) | metadata signals extractable PD data (IC50) |
| `Murthy_2014.pdf` | Murthy PS et al., Fermentative recovery of lipids and pro…, Journal of food science and… (2014) | pd | 4 | [10.1007/s13197-012-0730-z](https://doi.org/10.1007/s13197-012-0730-z) | [25190843](https://www.ncbi.nlm.nih.gov/pubmed/25190843) | metadata signals extractable PD data (EC50) |
| `Reyes_2018.pdf` | Reyes Jara AM et al., Preparation of soy protein hydrolysates…, Food chemistry (2018) | pd | 4 | [10.1016/j.foodchem.2018.05.013](https://doi.org/10.1016/j.foodchem.2018.05.013) | [29853383](https://www.ncbi.nlm.nih.gov/pubmed/29853383) | metadata signals extractable PD data (IC50) |
| `Wei_2020.pdf` | Wei P et al., Characteristics of pressurized hot wate…, Journal of food science and… (2020) | pd | 4 | [10.1007/s13197-020-04441-2](https://doi.org/10.1007/s13197-020-04441-2) | [33071329](https://www.ncbi.nlm.nih.gov/pubmed/33071329) | metadata signals extractable PD data (IC50) |
| `Yang_2021.pdf` | Yang G et al., Purification and characterization of a…, Journal of food science (2021) | pd | 4 | [10.1111/1750-3841.15754](https://doi.org/10.1111/1750-3841.15754) | [34056723](https://www.ncbi.nlm.nih.gov/pubmed/34056723) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 00:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abadía-García_2021 | irrelevant | 0 | 0 | The study is an in-vitro food science investigation of ACE inhibitory activity and protein structure, not a pharmacokinetic study of protein hydrolysate disposition. |
| popPK | Arise_2019 | irrelevant | 0 | 0 | The study is an in-vitro investigation of enzyme inhibition and antioxidant activity, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Bailey_1986 | irrelevant | 0 | 0 | The study analyzes acrylamide exposure via hemoglobin adducts and does not report pharmacokinetic parameters for protein hydrolysate as a drug. |
| popPK | Bjerknes_2024 | irrelevant | 0 | 0 | The study reports in vitro pharmacodynamic parameters (DPP-IV IC50, glucose uptake) rather than pharmacokinetic disposition parameters (CL, V, ka) for the protein hydrolysate. |
| popPK | Brinson_1989 | irrelevant | 0 | 0 | The study measures mucosal albumin clearance and water absorption in response to protein hydrolysate perfusion, not the systemic pharmacokinetic parameters (CL, V, ka) of the protein hydrolysate itself. |
| popPK | Brinson_1989_2 | irrelevant | 2 | 0 | The study measures intestinal water absorption and albumin clearance in rats, not the systemic pharmacokinetic parameters (CL, V, t1/2) of the protein hydrolysate itself. |
| popPK | Chai_2021 | irrelevant | 0 | 0 | The study focuses on the identification and in vitro stability/antioxidant properties of peptides from jackfruit seed protein hydrolysates, with no pharmacokinetic parameters reported. |
| popPK | Chandrasekaran_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of glucose uptake and receptor signaling, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Chel-Guerrero_2017 | irrelevant | 0 | 0 | The study evaluates the hypotensive and ACE-inhibitory effects of protein hydrolysates, not their pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant properties and structural characteristics of black bean protein hydrolysate, containing no pharmacokinetic data. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The study focuses on the purification and in-vitro antioxidant mechanisms of specific peptides, not the pharmacokinetics of the protein hydrolysate. |
| popPK | Chi_2015 | irrelevant | 0 | 0 | The paper describes the purification and antioxidant activity of peptides from fish protein hydrolysate, not the pharmacokinetics of a drug. |
| popPK | Choi_2007 | irrelevant | 0 | 0 | The study is a mechanistic investigation of GPCR activation and intracellular signaling, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Chunkao_2020 | irrelevant | 0 | 0 | The study is an in-vitro analysis of the antioxidant and iron-binding properties of mung bean protein hydrolysates, containing no pharmacokinetic data. |
| popPK | Coscueta_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on the bioactivity (antioxidant/ACE inhibition) and peptide identification of soy protein hydrolysates, containing no pharmacokinetic parameters. |
| popPK | Costa_2005 | irrelevant | 0 | 0 | The study investigates the hemodynamic and renal functional effects (blood pressure, clearance of creatinine/lithium) of a protein hydrolysate, but does not report pharmacokinetic parameters (CL, V, ka, t1/2) for the hydrolysate itself. |
| popPK | Dang_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacological (ACE inhibitory/hypotensive) activity of specific peptides derived from broccoli protein hydrolysate, not the pharmacokinetic disposition parameters (CL, V, etc.) of the protein hydrolysate itself. |
| popPK | Duffuler_2022 | irrelevant | 0 | 0 | The paper is a review of bioactive peptides and protein hydrolysates that explicitly states pharmacokinetics are poorly understood, and it does not report any original quantitative PK parameters for a specific protein hydrolysate. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment of N-nitrosamines in food and does not contain pharmacokinetic data for protein_hydrolysate. |
| popPK | Fadimu_2023 | irrelevant | 0 | 0 | The study focuses on in-silico identification and in-vitro ACE inhibition of peptides, containing no pharmacokinetic parameters. |
| popPK | Farup_2016 | irrelevant | 2 | 2 | The study measures the pharmacokinetics of amino acid metabolites (TAA, EAA, Leucine) rather than the parent drug protein_hydrolysate, and does not report standard PK parameters (CL, V, ka) for the protein itself. |
| popPK | Fatoki_2023 | irrelevant | 0 | 0 | The paper is an in silico computational study identifying potential therapeutic peptides for ALS and does not report any pharmacokinetic parameters or disposition data. |
| popPK | Feng_2021 | irrelevant | 0 | 0 | The paper describes the purification and in-vitro enzymatic inhibition of a peptide from protein hydrolysate, not the pharmacokinetics of the hydrolysate itself. |
| popPK | G_2022 | irrelevant | 0 | 0 | no_text gate: only 159 chars of text extracted (&lt; 400) |
| popPK | Gaudel_2013 | irrelevant | 0 | 0 | The study focuses on the metabolic and insulinotropic effects of whey protein hydrolysate, not on its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| PGx | Gaudel_2013 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of a whey protein hydrolysate in different mouse genotypes (ob/ob vs. wild-type), but it does not report how a specific human gene variant or genotype alters the PK/PD of the drug itself. |
| popPK | Girgih_2015 | irrelevant | 0 | 0 | The study reports in vitro enzyme inhibition kinetics (Vmax, Km, Ki) and blood pressure changes, but does not report pharmacokinetic disposition parameters (CL, V, ka, t1/2) for the protein hydrolysate. |
| popPK | Gonzalez-de_2024 | irrelevant | 0 | 0 | The study focuses on the production, characterization, and in vitro biological properties (antioxidant/anti-inflammatory) of protein hydrolysates, with no pharmacokinetic parameters reported. |
| popPK | Gonzalez-de_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antioxidant/anti-inflammatory properties and peptidomics of olive leaf protein hydrolysates, with no pharmacokinetic parameters reported. |
| popPK | Hau_2025 | irrelevant | 0 | 0 | The study focuses on in vitro enzyme inhibition (alpha-glucosidase) and molecular docking, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate. |
| popPK | Hidayat_2023 | irrelevant | 0 | 0 | The paper focuses on the formulation and characterization of a chitosan-nanoparticle delivery system for protein hydrolysate, reporting physical parameters (size, entrapment efficiency) rather than quantitative pharmacokinetic disposition parameters (CL, V, ka) for the drug itself. |
| popPK | Hu_2015 | irrelevant | 0 | 0 | The study focuses on the in-vitro antioxidant activity and purification of peptides from skate muscle protein hydrolysates, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Hu_2020 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant activity and purification of peptides from monkfish protein hydrolysate, containing no pharmacokinetic data. |
| popPK | Hunsakul_2022 | irrelevant | 0 | 0 | The paper describes the optimization of enzymatic hydrolysis conditions and antioxidant properties of rice bran protein hydrolysates in vitro, containing no pharmacokinetic data. |
| popPK | Inthuwanarud_2016 | irrelevant | 0 | 0 | The study reports in-vitro antioxidant activity (IC50) and molecular weight of plant protein hydrolysates, not pharmacokinetic parameters. |
| popPK | Jensen_2007 | irrelevant | 0 | 0 | The study investigates the effect of fish protein hydrolysate on tumor growth and vasculature using MRI, not the pharmacokinetic disposition parameters of the protein hydrolysate itself. |
| popPK | Jian_2025 | irrelevant | 0 | 0 | The paper is a protocol for single-cell multiomics analysis of cancer immunotherapy response and contains no pharmacokinetic data for protein_hydrolysate. |
| popPK | Joel_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of ACE inhibitory activity and peptide identification, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for the protein hydrolysate. |
| popPK | Johny_2022 | irrelevant | 0 | 0 | The paper describes the production and antioxidant characterization of egg white protein hydrolysates, not the pharmacokinetics of a drug. |
| popPK | Karami_2019 | irrelevant | 0 | 0 | The paper describes the identification of bioactive peptides from wheat germ hydrolysate and their in-vitro enzymatic activity (ACE inhibition), not the pharmacokinetic disposition of the hydrolysate itself. |
| popPK | Ketprayoon_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study on the preparation and lipase inhibitory activity of protein hydrolysates, not a pharmacokinetic study. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | The study evaluates antioxidant activity and free radical scavenging in vitro and in zebrafish, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate. |
| popPK | Lemoine_2024 | irrelevant | 0 | 0 | The study is a clinical trial assessing growth and tolerance in infants fed rice protein hydrolysate formula, not a pharmacokinetic study measuring disposition parameters (CL, V, etc.) for the drug. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antioxidant peptide purification and radical scavenging activity, containing no pharmacokinetic parameters (CL, V, ka, etc.) for protein hydrolysate. |
| popPK | Lin_2018 | irrelevant | 0 | 0 | The study reports in-vitro ACE inhibitory activity (IC50) and blood pressure changes in rats, but does not report pharmacokinetic parameters (CL, V, ka, t1/2) for the protein hydrolysate. |
| popPK | Lu_2019 | irrelevant | 0 | 0 | The study focuses on the extraction, identification, and structure-activity relationship of antioxidant peptides from sesame protein hydrolysate, not on the pharmacokinetic disposition of the hydrolysate itself. |
| popPK | Ma_2021 | irrelevant | 0 | 0 | The study focuses on the antihypertensive activity and enzymatic inhibition of specific peptides, not the pharmacokinetic disposition parameters (CL, V, etc.) of the protein hydrolysate. |
| popPK | Mao_2023 | irrelevant | 2 | 0 | The paper describes an analytical method development for protein hydrolysates and mentions applying it to mice, but the provided evidence contains no quantitative pharmacokinetic parameter values (CL, V, ka, etc.) for the subject drug. |
| popPK | Martin_2015 | irrelevant | 0 | 0 | The study evaluates antihypertensive and cardioprotective effects (blood pressure, ACE activity) rather than pharmacokinetic disposition parameters (CL, V, t1/2) for the protein hydrolysate. |
| popPK | Megías_2006 | irrelevant | 0 | 0 | The paper describes the purification of ACE-inhibitory peptides from protein hydrolysates using affinity chromatography and reports in vitro IC50 values, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate itself. |
| popPK | Mennella_2011 | irrelevant | 0 | 0 | The study examines growth patterns and feeding behavior in infants, not the pharmacokinetic disposition parameters (CL, V, etc.) of protein hydrolysate. |
| popPK | Mirzaei_2018 | irrelevant | 0 | 0 | The paper reports in-vitro bioactivity (ACE inhibition, antioxidant capacity) and molecular docking of protein hydrolysates, not pharmacokinetic parameters. |
| popPK | Montone_2019 | irrelevant | 0 | 0 | The paper reports in-vitro bioactivity assays (ACE inhibition, antioxidant activity) and peptide identification, not pharmacokinetic parameters. |
| popPK | Murthy_2014 | irrelevant | 0 | 0 | The paper describes the production and functional properties (antimicrobial/antioxidant) of protein hydrolysate, not its pharmacokinetics. |
| popPK | Noptana_2026 | irrelevant | 0 | 0 | The paper is an in-vitro food science study characterizing the antioxidant properties and physicochemical traits of rice bran protein hydrolysates, containing no pharmacokinetic data. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension and does not report pharmacokinetic parameters for protein_hydrolysate. |
| popPK | Orio_2017 | irrelevant | 0 | 0 | The paper reports in-vitro ACE-inhibitory activity (IC50) of specific peptides, not pharmacokinetic disposition parameters (CL, V, etc.) for the protein hydrolysate. |
| popPK | Pan_2019 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant activities (radical scavenging, chelation) of isolated peptides, not pharmacokinetic parameters (CL, V, ka, etc.) for protein hydrolysate. |
| popPK | Peng_2025 | irrelevant | 0 | 0 | The study focuses on the preparation and in-vitro enzymatic activity (AChE inhibition) of protein hydrolysates, not on pharmacokinetic parameters like clearance or volume. |
| popPK | Poddar_2024 | irrelevant | 0 | 0 | The study reports in vitro enzyme inhibition (ACE/renin) parameters, not pharmacokinetic disposition parameters (CL, V, ka, etc.) for the protein hydrolysate. |
| popPK | Reyes_2018 | irrelevant | 0 | 0 | The paper describes the preparation and antioxidant activity of soy protein hydrolysates in vitro, not the pharmacokinetics of a drug. |
| PGx | Rowlands_2001 | not_relevant | 0 | 0 | The paper studies the effect of dietary protein sources (soy/whey) on CYP enzyme expression, not the effect of a gene variant/genotype on the pharmacokinetics or pharmacodynamics of protein_hydrolysate. |
| popPK | Ruiz-López_2023 | irrelevant | 0 | 0 | The study is an in silico analysis of specific peptides derived from rice protein hydrolysate, not a pharmacokinetic study of the protein hydrolysate itself as a drug, and no quantitative PK parameters (CL, V, etc.) are reported. |
| popPK | Sangiorgio_2022 | irrelevant | 0 | 0 | The paper reports in-vitro ACE-inhibitory activity and stability of soy protein hydrolysates, not pharmacokinetic parameters (CL, V, ka, etc.) for the drug protein_hydrolysate. |
| PGx | Sedlar_2026 | not_relevant | 0 | 0 | The paper studies plant metabolic responses to a biostimulant, not human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Snipe_2017 | irrelevant | 0 | 0 | The study investigates gastrointestinal integrity and permeability markers (I-FABP, lactulose/rhamnose) in response to heat stress, not the pharmacokinetic disposition parameters (CL, V, ka) of the protein hydrolysate. |
| popPK | Sonklin_2021 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activities (EC50 values for radical scavenging) of specific peptides, not pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate. |
| popPK | Su_2023 | irrelevant | 0 | 0 | The study focuses on the in-vitro purification, identification, and molecular docking of ACE-inhibitory peptides from protein hydrolysate, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for the hydrolysate itself. |
| popPK | Sukrasno_2025 | irrelevant | 0 | 0 | The study is an in-vitro food science investigation of protein hydrolysate production and ACE inhibition, containing no pharmacokinetic data. |
| popPK | Sun_2012 | irrelevant | 0 | 0 | The study focuses on the antioxidant activity of the protein hydrolysate in vitro and in vivo, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Sun_2019 | irrelevant | 0 | 0 | The study focuses on the in-vitro isolation and ACE inhibitory activity of peptides from a protein hydrolysate, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for the hydrolysate itself. |
| popPK | Suttikhana_2026 | irrelevant | 0 | 0 | The paper is a critical review discussing general concepts of peptide bioavailability and precision nutrition, and does not report specific quantitative pharmacokinetic parameters (CL, V, etc.) for a specific drug named 'protein_hydrolysate'. |
| popPK | Tao_2018 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antioxidant activity and peptide isolation, containing no pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate. |
| popPK | Tian_2022 | irrelevant | 0 | 0 | The study reports in-vitro enzyme inhibition kinetics (Vmax, Km, Ki) and molecular docking for pancreatic lipase inhibitors, not pharmacokinetic disposition parameters (CL, V, ka) for protein hydrolysate. |
| popPK | Tian_2023 | irrelevant | 0 | 0 | The paper is a fermentation and food chemistry study using oyster protein hydrolysate as a substrate for nattokinase production, not a pharmacokinetic study of protein hydrolysate as a drug. |
| popPK | Upata_2022 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant and tyrosinase inhibition activities of jellyfish protein hydrolysates, not pharmacokinetic parameters. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The paper describes the purification and in-vitro antioxidant characterization of a peptide, containing no pharmacokinetic data. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study focuses on the preparation, purification, and in vitro antioxidant activity of protein hydrolysates, not on pharmacokinetic parameters like clearance or volume. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activity and peptide purification, not pharmacokinetic parameters. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper reports in-vitro DPP-IV inhibitory activities (IC50) of oat protein hydrolysates and peptides, not pharmacokinetic parameters (CL, V, ka, etc.) for protein_hydrolysate. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study is an in-vitro investigation of peptide identification, ADH activation activity, and Caco-2 cell permeability, containing no pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate. |
| popPK | Wei_2020 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Xie_2024 | irrelevant | 0 | 0 | The study focuses on the biological activity (ACE inhibition) and in silico prediction of a specific peptide, not on the quantitative pharmacokinetic parameters (CL, V, ka) of the protein hydrolysate itself. |
| popPK | Yang_2008 | irrelevant | 0 | 0 | The study investigates the renoprotective and antihypertensive effects of soy protein hydrolysate in rats, reporting physiological outcomes (blood pressure, renal function) rather than pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yang_2015 | irrelevant | 0 | 0 | The study focuses on the optimization of Maillard reaction conditions to enhance the anti-allergy and antioxidant properties of fish protein hydrolysates, not on pharmacokinetic parameters. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activity (EC50 values) and physicochemical characterization of peptides, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yang_2019_2 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant activity of peptides from hairtail protein hydrolysate and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The study focuses on the purification, characterization, and in-vitro ACE inhibitory activity of a specific peptide derived from protein hydrolysate, not on the pharmacokinetic disposition parameters of the hydrolysate itself. |
| popPK | Zambrowicz_2015 | irrelevant | 0 | 0 | The study focuses on the isolation and in-vitro biological characterization (antioxidant, ACE inhibitory) of peptides, not on the pharmacokinetic disposition of the protein hydrolysate. |
| popPK | Zarei_2016 | irrelevant | 0 | 0 | The study focuses on the generation and characterization of protein hydrolysates for iron-chelating activity, not on pharmacokinetic parameters. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates antioxidant activity and cellular protective effects in vitro, not pharmacokinetic parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on the in vitro antioxidant activity and in vivo oxidative stress effects of rice protein hydrolysates, not on pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a food chemistry study on the structural properties and antioxidant activity of soy protein hydrolysate-EGCG conjugates, containing no pharmacokinetic data. |
| popPK | Zhao_2016 | irrelevant | 0 | 0 | The study focuses on the antioxidant and anti-fatigue bioactivities of a protein hydrolysate peptide fraction, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Zhao_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant activity of peptides from fish protein hydrolysates and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug protein_hydrolysate. |
| popPK | Zou_2014 | irrelevant | 0 | 0 | The study reports in vivo antihypertensive activity (blood pressure changes) and in vitro ACE inhibition, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the protein hydrolysate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprotein_hydrolysate%5D&amp;body=Drug%3A%20protein_hydrolysate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_protein_hydrolysate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 00:43 UTC</sub>
