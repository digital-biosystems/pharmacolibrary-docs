<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Oleic acid&quot;}]"></div>

# Oleic acid

- **generic name:** Oleic acid
- **T3DB:** [T3D4802](http://www.t3db.ca/toxins/T3D4802) · **DrugBank:** [DB04224](https://go.drugbank.com/drugs/DB04224) · **PubChem:** [CID 445639](https://pubchem.ncbi.nlm.nih.gov/compound/445639)
- **groups:** approved, investigational, vet_approved

## About

Oleic acid is an unsaturated fatty acid that occurs naturally in various animal and vegetable fats and oils. It is an odorless, colourless oil, although commercial samples may be yellowish. In chemical terms, oleic acid is classified as a monounsaturated omega-9 fatty acid. …

- **Category:** Pesticide, Household Toxin, Industrial/Workplace Toxin, Food Toxin, Natural Toxin, Plant Toxin, Animal Toxin
- **Sources and uses:** This is an endogenously produced metabolite found in the human body. It is used in metabolic reactions, catabolic reactions or waste generation.
- **Detected in:** blood, cerebrospinal fluid, feces, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4802">T3DB T3D4802</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 112-80-1 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:16196">ChEBI 16196</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| CO2 (beta-oxidation product) | metabolite | — (mass units only) | — | — | — | — |
| oleic_acid | metabolite | 282.468 | C18H34O2 | PubChem | [445639](https://pubchem.ncbi.nlm.nih.gov/compound/445639) | Pérez_2006 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.85).">rat</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Bookstaff_2003_reference](drugs/toxin_oleic_acid/OleicAcid_Bookstaff2003_reference.md) | — | 1-compartment (no model) | 1 | Bookstaff RC et al., The safety of the use of ethyl oleate i…, Regulatory toxicology and p… (2003) | [10.1016/s0273-2300(02)00043-0](https://doi.org/10.1016/s0273-2300(02)00043-0) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Pérez_2006_reference](drugs/toxin_oleic_acid/OleicAcid_Prez2006_reference.md) | — | 1-compartment (no model) | 2 | Pérez LY et al., Plasma levels, tissue distribution, and…, Current therapeutic researc… (2006) | [10.1016/j.curtheres.2006.12.005](https://doi.org/10.1016/j.curtheres.2006.12.005) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **LIPC** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Wikoff_2013](drugs/toxin_oleic_acid/pgx_Wikoff_2013_LIPC_Q100.md) | Wikoff WR et al., Pharmacometabolomics reveals racial dif…, PloS one (2013) | [10.1371/journal.pone.0057639](https://doi.org/10.1371/journal.pone.0057639) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **PLA2G4C** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | unknown | [Wikoff_2013](drugs/toxin_oleic_acid/pgx_Wikoff_2013_PLA2G4C_Q100.md) | Wikoff WR et al., Pharmacometabolomics reveals racial dif…, PloS one (2013) | [10.1371/journal.pone.0057639](https://doi.org/10.1371/journal.pone.0057639) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=oleic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skin | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` unknown | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: FABP1 (inhibitor), FABP1 (unknown), FABP3 (unknown), FABP4 (inhibitor), FABP4 (unknown), FABP7 (unknown), GC (unknown), LIPC (unknown), PLA2G4C (unknown), PMP2 (unknown), PPARA (unknown), PPARD (unknown), PPARG (target), RXRA (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-05 22:12 | 30:33 | 0/2/0 | 0/0/0 | 0/0/2 | 621,850/37,093 | ollama / glm-5.3-flash | 65 | 5/37 | 65/0 | 0 |

## Coverage

- **PubMed hits:** 545 matched, 214 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pérez_2006.pdf` | Pérez LY et al., Plasma levels, tissue distribution, and…, Current therapeutic researc… (2006) | popPK | 9 | [10.1016/j.curtheres.2006.12.005](https://doi.org/10.1016/j.curtheres.2006.12.005) | [24678113](https://pubmed.ncbi.nlm.nih.gov/24678113) | Radiolabeled oleic acid PK in rats with numeric Cmax, Tmax, t1/2α/β, tissue AUC, and excretion values all reported in the abstract; oleic acid serves as surrogate tracer though it is the labeled subject substance. |
| `Buist_2010.pdf` | Buist HE et al., New in vitro dermal absorption database…, Regulatory toxicology and p… (2010) | popPK | 8 | [10.1016/j.yrtph.2010.02.008](https://doi.org/10.1016/j.yrtph.2010.02.008) | [20178823](https://pubmed.ncbi.nlm.nih.gov/20178823) | Oleic acid was measured in in vitro dermal absorption experiments yielding Kp, lag time and K(SC,W) parameters, but the numeric values are not present in the provided evidence (abstract only). |
| `Beierwaltes_1975.pdf` | Beierwaltes WH et al., Myocardial uptake of labeled oleic and…, Journal of nuclear medicine… (1975) | popPK | 7 |  | [1159515](https://pubmed.ncbi.nlm.nih.gov/1159515) | Tissue-distribution time-course and disappearance rates of labeled oleic acid in rats and dogs are reported, but the numeric parameter values appear to live in tables/figures not included in the evidence. |
| `Bookstaff_2003.pdf` | Bookstaff RC et al., The safety of the use of ethyl oleate i…, Regulatory toxicology and p… (2003) | popPK | 6 | [10.1016/s0273-2300(02)00043-0](https://doi.org/10.1016/s0273-2300(02)00043-0) | [12662915](https://pubmed.ncbi.nlm.nih.gov/12662915) | Quantitative ADME data (absorption %, fecal elimination %, CO2 excretion) for the oleic acid moiety (triolein/ethyl oleate) in rats are present in the text, though oleic acid is technically the moiety of the test substances rather than the administered substance itself. |
| `Kamp_2003.pdf` | Kamp F et al., Rapid flip-flop of oleic acid across th…, The Journal of biological c… (2003) | popPK | 6 | [10.1074/jbc.M206648200](https://doi.org/10.1074/jbc.M206648200) | [12499383](https://pubmed.ncbi.nlm.nih.gov/12499383) | Reports kinetic parameters (partitioning, flip-flop rates, esterification kinetics) for oleic acid in adipocytes, but numeric values are not present in the abstract text. |
| `Spooner_1988.pdf` | Spooner PJ et al., The ionization and distribution behavio…, The Journal of biological c… (1988) | popPK | 5 |  | [3335552](https://pubmed.ncbi.nlm.nih.gov/3335552) | Reports numeric partition coefficient (~7) and pKapp (7.4–7.5) for oleic acid in isolated rat lymph chylomicrons; these are physicochemical distribution parameters rather than full toxicokinetic disposition values. |
| `Gouda_2025.pdf` | Gouda M et al., Sustainable cocoa biowaste-based carbox…, International journal of bi… (2025) | pd | 4 | [10.1016/j.ijbiomac.2025.142927](https://doi.org/10.1016/j.ijbiomac.2025.142927) | [40210048](https://www.ncbi.nlm.nih.gov/pubmed/40210048) | metadata signals extractable PD data (IC50) |
| `Aspenström-Fagerlund_2015.pdf` | Aspenström-Fagerlund B et al., Oleic acid increases intestinal absorpt…, Toxicology letters (2015) | pgx | 7 | [10.1016/j.toxlet.2015.06.009](https://doi.org/10.1016/j.toxlet.2015.06.009) | [26071310](https://www.ncbi.nlm.nih.gov/pubmed/26071310) | metadata signals extractable PGX data (ABCG2, PK/PD-context) |
| `Liu_2022.pdf` | Liu JM et al., Screening and verification of CYP3A4 in…, Journal of ethnopharmacology (2022) | pgx | 7 | [10.1016/j.jep.2021.114643](https://doi.org/10.1016/j.jep.2021.114643) | [34534597](https://www.ncbi.nlm.nih.gov/pubmed/34534597) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-05 22:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abbott_2023 | not_relevant | 0 | 0 | Oleic acid is only used to induce steatosis in a cell model; no gene variant effect on PK/PD parameters is reported. |
| popPK | Abdnim_2024 | irrelevant | 0 | 0 | Oleic acid appears only as a GC-MS compositional percentage (19.33%) of a seed oil; no kinetic parameters of oleic acid are reported, and in vitro assays test the oil, not oleic acid toxicokinetics. |
| popPK | Adachi_2003 | irrelevant | 0 | 0 | Oleic acid appears only as an oily excipient in microcapsule formulation studies of PTSA; no kinetic parameters of oleic acid itself. |
| popPK | Agotegaray_2016 | irrelevant | 3 | 2 | Oleic acid appears only as a functionalizing coating on magnetic nanoparticles; tissue distribution data belong to the nanoparticle formulations, not to oleic acid's own toxicokinetics, and no numeric kinetic values appear in the evidence. |
| PGx | Aikawa_2021 | not_relevant | 0 | 0 | oleic_acid is an endogenous fatty acid metabolite, not a drug; ABCA7 genotype alters its brain levels, not a PK/PD parameter of drug exposure or pharmacodynamic response. |
| PGx | Anwar_2019 | not_relevant | 0 | 0 |  |
| popPK | Appelgren_1980 | irrelevant | 4 | 1 | Autoradiographic tissue distribution of 14C-oleic acid label in mice is kinetic disposition but only semi-quantitative; no numeric half-life, rate constants or concentration values are given in the evidence. |
| popPK | Asfour_2020 | irrelevant | 0 | 0 | Oleic acid appears only as a SEDDS formulation excipient/vehicle, with no kinetic parameters for oleic acid itself. |
| PGx | Aspenström-Fagerlund_2015 | not_relevant | 0 | 0 | No gene variant/genotype reported; oleic acid affects transporter-mediated PK, not a pharmacogenomic effect. |
| popPK | Beierwaltes_1975 | relevant | 7 | 3 | Tissue-distribution time-course and disappearance rates of labeled oleic acid in rats and dogs are reported, but the numeric parameter values appear to live in tables/figures not included in the evidence. |
| popPK | Belfrage_1969 | irrelevant | 1 | 5 | Oleic acid is an analytical subject in a chemical partition/separation method, not an in vivo toxicokinetic study; the only value is a liquid-liquid partition coefficient for isolation, not a disposition parameter. |
| popPK | Bian_2020 | irrelevant | 1 | 0 | Gene expression study of GSK-3β in oleic acid-treated fish cells; oleic acid is an inducer, not a substance whose toxicokinetic parameters are measured. |
| popPK | Bian_2026 | irrelevant | 0 | 0 | Oleic acid is only used to induce lipid accumulation in fish hepatocytes; no kinetic parameters for oleic acid are reported. |
| popPK | Birudaraj_2005 | irrelevant | 0 | 0 | Oleic acid is only a permeation enhancer for buspirone transport across porcine buccal mucosa; no toxicokinetic parameters for oleic acid itself are reported. |
| popPK | Björntorp_1996 | irrelevant | 1 | 0 | Oleic acid appears only as a tracer label in triglyceride turnover studies; no numeric kinetic parameters for oleic acid itself are present. |
| popPK | Borgström_1967 | irrelevant | 2 | 3 | This is an in vitro physicochemical study of oleic acid partitioning between micellar and oil phases in bile salt solution (pKa ~7), not a toxicokinetic disposition parameter (e.g., half-life, clearance, tissue:plasma partition) in humans or animals; only the pKa value is stated, with other partition values apparently in figures not provided. |
| popPK | Buist_2010 | relevant | 8 | 2 | Oleic acid was measured in in vitro dermal absorption experiments yielding Kp, lag time and K(SC,W) parameters, but the numeric values are not present in the provided evidence (abstract only). |
| PGx | Cai_2023 | not_relevant | 2 | 3 | Plant metabolic gene affecting seed oil composition, not pharmacokinetic/pharmacodynamic effects of oleic acid as a drug. |
| PGx | Chatuphonprasert_2020 | not_relevant | 0 | 0 | oleic acid is a nutrient/lipid not a drug, and no gene variant effect on PK/PD parameters is reported—only diet-induced gene expression changes in HepG2 cells. |
| PGx | Chen_2024 | not_relevant | 1 | 1 | Oleic acid is investigated as a microenvironmental factor upregulating PPARγ/ABCG2 chemoresistance, not as a drug; no gene variant effect on oleic acid PK/PD parameters is reported. |
| popPK | Connor_1986 | irrelevant | 1 | 1 | Oleic acid appears only as a liposome membrane component, not as a toxicokinetic subject; the parameters concern liposome biodistribution, with no numeric values for oleic acid present. |
| popPK | Coreta-Gomes_2016 | irrelevant | 0 | 0 | Oleic acid appears only as a dietary comparator in an in vitro bile-salt micelle solubility study of cholesterol, with no kinetic parameters for oleic acid itself. |
| PGx | Cuní-López_2026 | not_relevant | 0 | 0 | Oleic acid is used as a cell-culture lipid-loading reagent, not a drug; no pharmacokinetic or pharmacodynamic parameters are modeled relative to APOE genotype. |
| PGx | Das_2003 | not_relevant | 0 | 0 | Oleic acid is only a liposomal excipient; no gene variant effect on its PK/PD is reported. |
| popPK | Dasí-Navarro_2025 | irrelevant | 0 | 1 | Oleic acid appears only as a metabolomic pathway hit in a human mycotoxin-exposure biomonitoring study with no kinetic parameters for oleic acid itself. |
| popPK | Fadhlaoui_2020 | irrelevant | 0 | 0 | Oleic acid appears only as a biofilm fatty acid composition endpoint under nickel exposure; no kinetic parameters (half-life, rate constants, partition coefficients) for oleic acid are reported. |
| popPK | Fazzari_2019 | irrelevant | 3 | 1 | The subject substance is 10-nitro-oleic acid (a nitroalkene derivative), not oleic acid itself, and no numeric kinetic values appear in the evidence (likely live in figures not provided); measured in dogs. |
| PGx | Feng_2024 | not_relevant | 0 | 0 | No genetic variant/genotype effect on oleic acid PK/PD; only quercetin effects on lipid accumulation in chicken hepatocytes. |
| PGx | Fridén_2021 | not_relevant | 1 | 5 | Oleic acid is an endogenous fatty acid biomarker, not a drug; the genotype adjustment was a covariate, not a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Fu_2023 | irrelevant | 1 | 2 | Oleic acid appears only as a comparator ligand, HepG2 cell-model inducer, and diet component; the clearance value (7.025 mL/min/kg) belongs to oxLig-1, not oleic acid. |
| popPK | Gong_1994 | irrelevant | 1 | 0 | Oleic acid appears only as a non-inhibiting comparator in a binding assay for a bile acid-binding protein; kinetic parameters (Km, Vmax) belong to taurocholate, not oleic acid. |
| popPK | Honda_2013 | irrelevant | 0 | 0 | Oleic acid appears only as an identified endogenous fatty acid constituent in a [14C]CS-1036 rat study, not as the subject with any kinetic parameters. |
| popPK | Hultin_1994 | irrelevant | 4 | 3 | Oleic acid is used only as a radiolabel marker for the long-chain component of emulsions; kinetic outcome measures (clearance, oxidation) concern the emulsion particles, and no numeric oleic acid kinetic parameters appear in the evidence. |
| popPK | Jiang_2018 | irrelevant | 1 | 1 | Oleic acid appears only as a permeation enhancer vehicle for meloxicam delivery; no kinetic parameters for oleic acid itself are reported. |
| popPK | Kamp_2003 | relevant | 6 | 3 | Reports kinetic parameters (partitioning, flip-flop rates, esterification kinetics) for oleic acid in adipocytes, but numeric values are not present in the abstract text. |
| PGx | Kawaguchi_2019 | not_relevant | 2 | 5 | Oleic acid is an endogenous fatty acid measured as a meat-composition trait, not a drug, and no PK/PD parameter or pharmacogenomic effect is reported—only genotype associations with oleic acid percentage. |
| popPK | Khan_2013 | irrelevant | 1 | 3 | Oleic acid is only a capping reagent for CdS/CdSe quantum dots; kinetic parameters (uptake/efflux rates) concern cadmium, not oleic acid, though numeric values may exist elsewhere. |
| PGx | Khisamov_1988 | not_relevant | 0 | 10 | No gene variant or pharmacogenomic effect; only oleic acid effects on bacterial proliferation. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | Oleic acid appears only as an in vitro co-treatment reagent (100 μM lipid-accumulation inducer); the kinetic parameters belong to AITC metabolites, not oleic acid. |
| PGx | Kim_2026 | not_relevant | 0 | 0 | Paper describes CRISPR editing of fatty acid biosynthesis genes in soybean seeds, not pharmacogenomic effects on oleic acid PK/PD parameters. |
| PGx | Koletzko_2018 | not_relevant | 0 | 0 | HCV genotype (viral variant) affects lipid handling in vitro, not a host pharmacogenomic effect on oleic acid PK/PD parameter. |
| PGx | Kopke_2006 | not_relevant | 0 | 0 | Study concerns magnetic nanoparticles using oleic acid only as a nanoparticle coating; no gene variant effect on PK/PD parameters reported. |
| popPK | Krämer_1997 | irrelevant | 1 | 4 | Oleic acid serves only as a membrane constituent altering partitioning of propranolol; kinetic parameters (pKa) pertain to drug-lipid interaction, not oleic acid's own toxicokinetics. |
| popPK | Kuo_2009 | irrelevant | 0 | 0 | Oleic acid serves only as a chemical penetration enhancer for ZnO nanoparticle delivery; no kinetic parameters for oleic acid itself. |
| popPK | Kyriakopoulos_2024 | irrelevant | 0 | 0 | Review focused on lutein for long COVID; oleic acid appears only as a component of olive oil carrier for lutein absorption, with no kinetic parameters for oleic acid at all. |
| popPK | Lam_1988 | irrelevant | 2 | 2 | Oleic acid appears only as a ligand used to characterize fatty acid binding proteins; no kinetic parameters (half-life, rate constants, partition coefficients, clearance) for oleic acid are reported, and no numeric binding values appear in the evidence. |
| PGx | Leamy_2017 | not_relevant | 0 | 0 | Plant GWAS of seed oleic acid content, not a pharmacokinetic/pharmacodynamic effect of a drug. |
| popPK | Lee_2018 | irrelevant | 0 | 0 | Oleic acid appears only as a formulation excipient/solvent for a drug API; no kinetic parameters of oleic acid itself are reported. |
| popPK | Lei_2017 | irrelevant | 0 | 0 | Oleic acid is used only as a reagent to establish a hypertrophic cell model; no kinetic parameters of oleic acid reported. |
| PGx | Li_2026 | not_relevant | 0 | 0 | Oleic acid is an endogenous metabolite, not a drug; no PK/PD parameters are studied. |
| popPK | Lituma-González_2025 | irrelevant | 2 | 3 | Purely computational docking/ADMET study with oleic acid binding energies and predicted absorption values, but no in vivo or in vitro toxicokinetic parameters (half-life, clearance, partition coefficients) for oleic acid disposition. |
| popPK | Liu_2015 | irrelevant | 2 | 2 | Oleic acid is only a chemical moiety used to synthesize a cytarabine prodrug; kinetic parameters (Ko/w, permeability, stability) belong to the prodrug, not oleic acid as subject substance, and values are not clearly given numerically. |
| PGx | Liu_2022_2 | not_relevant | 0 | 0 | Oleic acid is a CYP3A4 inhibitor, not the PK/PD drug; no gene variant/genotype/phenotype effect on oleic acid PK/PD is reported. |
| popPK | Liu_2024 | irrelevant | 1 | 2 | Oleic acid is used as a chemical additive affecting volatility/partitioning of esters in Baijiu (food chemistry), not a toxicokinetic study; no TK parameters for oleic acid itself. |
| PGx | Manjunath_2022 | not_relevant | 2 | 5 | Oleic acid is an endogenous metabolite altered by Disarib treatment, not a drug with gene-variant effects on its PK/PD parameters. |
| PGx | Martin_1986 | not_relevant | 3 | 7 | Genotype-dependent oleic acid metabolism in plants is not a pharmacogenomic effect on PK/PD parameters of oleic acid as a drug; effects are metabolic activity differences, not drug PK/PD. |
| popPK | Marzinek_2014 | irrelevant | 0 | 0 | Oleic acid is only one of several test ligands in molecular dynamics binding simulations to keratin; no toxicokinetic parameters in humans or animals are reported. |
| popPK | Mehta_2010 | irrelevant | 0 | 0 | Oleic acid is only a formulation component (vehicle) in a drug-release study with no toxicokinetic parameters for oleic acid itself. |
| popPK | Moreira_2010 | irrelevant | 1 | 1 | Oleic acid is used only as a penetration enhancer/vehicle for lumiracoxib; kinetic parameters belong to lumiracoxib, not oleic acid. |
| PGx | Moreira_2019 | not_relevant | 0 | 0 | Oleic acid is a dietary component reported to raise PON1 enzyme activity; no gene variant alters a PK/PD parameter of oleic acid as a drug. |
| PGx | Mountfield_2000 | not_relevant | 0 | 0 | No gene variant/genotype or pharmacogenomic effect; oleic acid is only an excipient inhibiting CYP3A. |
| popPK | Mura_1992 | irrelevant | 0 | 0 | Oleic acid is only a vehicle/enhancer excipient in an in vitro formulation study of clonazepam permeation; no kinetic parameters of oleic acid itself are reported. |
| popPK | Murphy_2002 | irrelevant | 2 | 4 | This is an in vitro cell-culture study of SCP-2-mediated fatty acid trafficking; oleic acid appears only as a tracer, with fold-changes in uptake but no toxicokinetic parameters (half-life, rate constants, clearance, etc.). |
| popPK | Niu_2002 | irrelevant | 1 | 2 | Oleic acid appears only as a membrane phospholipid acyl-chain component in vitro (cholesterol partitioning study); no toxicokinetic parameters for oleic acid itself are reported. |
| PGx | Oatman_2024 | not_relevant | 1 | 3 | SCD/PTEN genetic status influences tumor sensitivity to SCD inhibitor plus oleic acid diet, not a pharmacokinetic or pharmacodynamic parameter of oleic acid itself. |
| PGx | Odanga_2024 | not_relevant | 0 | 0 | Oleic acid is used as a lipogenic culture medium supplement, not a drug; no gene variant/genotype/phenotype effect on its PK/PD parameters is reported. |
| PGx | Olack_2022 | not_relevant | 1 | 3 | Oleic acid is tested only as an inhibitor of CYP2B6/CYP3A4 enzyme activity in vitro; no gene variant/genotype alters a PK or PD parameter of oleic acid. |
| popPK | Ouahabi_2023 | irrelevant | 1 | 2 | Oleic acid appears only as a plant extract component; ADME values are computational SwissADME/pkCSM in-silico predictions for many phytocompounds (e.g., bioavailability radar in Figure 7), not measured in vivo toxicokinetic parameters of oleic acid. |
| PGx | Pande_2020 | not_relevant | 1 | 1 | Oleic acid is used as a steatosis inducer, not a drug with measured PK/PD parameters, and SNP effects on G9a are only speculative discussion. |
| PGx | Pant_2019 | not_relevant | 0 | 0 | No gene variant/genotype/phenotype effect on PK/PD parameters of oleic acid is reported; findings concern farnesol effects on lipid metabolism via PPARα. |
| PGx | Pearl_1983 | not_relevant | 0 | 0 | Oleic acid is used to induce pulmonary hypertension; no gene variant or pharmacogenomic effect on oleic acid PK/PD is reported. |
| PGx | Plissonneau_2026 | not_relevant | 0 | 0 | Oleic acid is used to induce steatosis as an experimental condition, not as a drug with a gene-variant effect on its PK/PD parameters. |
| popPK | Qadir_2025 | irrelevant | 0 | 0 | Oleic acid appears only as a permeation enhancer excipient in clozapine transdermal patches; all kinetic parameters (flux, clearance, half-life, PBPK values) belong to clozapine, not oleic acid. |
| popPK | Qu_2021 | irrelevant | 0 | 0 | Oleic acid appears only as a formulation excipient in a chrysin SMEDDS; no kinetic parameters for oleic acid itself are reported. |
| popPK | Querobino_2019 | irrelevant | 1 | 1 | Oleic acid is used only as a formulation excipient/oil phase for voriconazole delivery; no toxicokinetic parameters (half-life, clearance, absorption constants etc.) of oleic acid itself are reported. |
| PGx | Raini_2021 | not_relevant | 0 | 0 | Oleic acid is only exogenously supplemented to test its effect on ZIKV titer; no gene variant/genotype effect on oleic acid PK/PD parameters is reported. |
| popPK | Renganathan_2021 | irrelevant | 1 | 1 | Oleic acid appears only as a plant-derived α-amylase inhibitor candidate examined by in vitro assay and in silico ADMET/docking; no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for oleic acid are reported, and the ADMET details live in supplementary Table S5. |
| popPK | Rey-Burusco_2015 | irrelevant | 0 | 0 | Structural/binding study of a nematode fatty acid-binding protein; oleic acid (sodium oleate) appears only as an NMR titration ligand, with no kinetic parameters for oleic acid. |
| PGx | Romualdo_2021 | not_relevant | 0 | 0 | Oleic acid is used only as a steatosis inducer, not as a drug with PK/PD parameters; no gene variant effects reported. |
| popPK | Rosen_2008 | irrelevant | 0 | 5 | This is an atmospheric/aerosol chemistry study of oleic acid ozonolysis on particles with surface reaction rate constants, not biological toxicokinetic parameters in any organism. |
| PGx | Saab_2015 | not_relevant | 2 | 3 | Paper reports IC50 correlations with ABCB1 expression but no fitted pharmacogenomic effect on PK/PD parameters of oleic acid. |
| popPK | Saik_2017 | irrelevant | 1 | 2 | Oleic acid is only a substrate reagent in a chemical/lipase synthesis of quercetin esters; no in vivo kinetic parameters of oleic acid are reported, and the log P values are for quercetin oleate derivatives with only comparative statements. |
| popPK | Samavati_2013 | irrelevant | 1 | 3 | Oleic acid is only an emulsion ingredient affecting partitioning of ethyl acetate; kinetic parameters belong to ethyl acetate, not oleic acid. |
| popPK | Samavati_2014 | irrelevant | 1 | 2 | Oleic acid is only a matrix component for aroma compound release; the kinetic parameters belong to ethyl acetate/diacetyl, not oleic acid's toxicokinetics. |
| popPK | Sasaki_2018 | irrelevant | 2 | 2 | Oleic acid appears only as a tested substrate showing no significant efflux in a transporter assay, with no kinetic parameters for oleic acid reported; the numeric kinetic data belong to cholesterol and taurocholate. |
| popPK | Savonen_2015 | relevant | 4 | 5 | Oleic acid is a radiolabel tracer for chylomicron lipid distribution in mutant mice; tissue percentages at timed points are given, but it functions mainly as a tracer rather than the kinetically characterized substance. |
| PGx | Schummer_2020 | not_relevant | 1 | 0 | Oleic acid is used only as a carbon source for yeast growth; no pharmacokinetic or pharmacodynamic parameters of oleic acid are reported, only growth phenotypes linked to Pex14p phosphorylation. |
| PGx | Sekiguchi_2016 | not_relevant | 2 | 3 | No gene variant/genotype effect is studied; oleic acid affects CYP2C9 metabolism of S-777469 in vitro, not a pharmacogenomic PK/PD parameter of oleic acid itself. |
| popPK | Serri_2025 | irrelevant | 0 | 0 | Oleic acid is only a bioactive component of olive oil correlated with gallstone dissolution outcomes; no kinetic parameters (half-life, rate constants, clearance, etc.) for oleic acid itself are reported. |
| popPK | Sethi_2022 | irrelevant | 1 | 1 | Oleic acid appears only as a formulation excipient for atazanavir; no kinetic parameters for oleic acid itself are reported. |
| PGx | Sheoran_2025 | not_relevant | 0 | 0 | Oleic acid appears only as a drought-stress metabolite in Brassica juncea; no drug or PK/PD parameter is involved, so there is no pharmacogenomic effect. |
| PGx | Shibuya_2013 | not_relevant | 2 | 4 | Reports fatty acid inhibition of UGT1A1 (enzyme-drug interaction), not a gene variant/genotype effect on oleic acid PK/PD. |
| PGx | Simmons_2021 | not_relevant | 2 | 3 | Oleic acid is used as an investigative fatty acid modulating Mtb growth and macrophage transcription, not a therapeutic drug with PK/PD parameters; no pharmacogenomic effect on PK/PD of oleic acid is reported. |
| PGx | Sniezek_2024 | not_relevant | 1 | 2 | Paper studies TAZ-deficiency and oleic acid supplementation effects on mitochondrial complexes, not a gene variant effect on oleic acid PK/PD parameters. |
| PGx | Sniezek_2025 | not_relevant | 0 | 0 | No gene variant effect on PK/PD parameter of oleic acid; oleic acid is a supplement, not a drug with pharmacogenomic effects. |
| popPK | Stamatopoulos_2023 | irrelevant | 0 | 0 | Oleic acid appears only as a biorelevant media component for solubility/permeability testing of the drug GSK254; all kinetic parameters (Vss, CL, biliary clearance) belong to GSK254, not oleic acid. |
| PGx | Stephens_2025 | not_relevant | 2 | 5 | Plin2 knockout alters microglial lipid droplet accumulation after oleic acid loading, but oleic acid is a nutrient stimulus, not a drug, and no PK/PD parameter effect is modeled. |
| PGx | Strandvik_2018 | not_relevant | 0 | 0 | Paper reports endogenous fatty acid (linoleic/DHA) levels in cftr-mutant mice; oleic acid is not studied and no pharmacokinetic/pharmacodynamic parameter is measured. |
| PGx | Sun_2021 | not_relevant | 0 | 0 | Enzyme engineering study improving catalytic efficiency of oleate hydratase; no gene variant affecting PK/PD parameters of oleic acid in a pharmacogenomic sense. |
| PGx | Sánchez_2018 | not_relevant | 0 | 0 | Study of α-synuclein variant effects on lipid metabolism in cell lines, not a pharmacogenomic effect on PK/PD parameters of oleic acid. |
| popPK | Tabboon_2022 | irrelevant | 1 | 2 | The kinetic/permeation parameters (Jss, Ps, K, Tlag, deposition) belong to cannabidiol (CBD) as the subject substance; oleic acid appears only as a penetration enhancer/vehicle additive, with any oleic-acid-specific values not separately provided. |
| popPK | Tuntiyasawasdikul_2014 | irrelevant | 1 | 0 | Oleic acid appears only as a permeation enhancer for methoxyflavones; no kinetic parameters for oleic acid itself are reported. |
| popPK | Viegas_2001 | irrelevant | 1 | 1 | Oleic acid appears only as a formulation excipient in a percutaneous penetration study of the drug peldesine; no kinetic parameters for oleic acid itself and no numeric values reported. |
| PGx | Vincent_2022 | not_relevant | 0 | 0 | Oleic acid is a metabolic selection pressure for bacterial enzyme evolution, not a drug; no pharmacogenomic effect on human PK/PD parameters. |
| PGx | Viterbo_2018 | not_relevant | 1 | 0 | GWAS of endogenous oleic acid composition in pork tissue, not a pharmacogenomic effect on a PK or PD parameter of a drug. |
| popPK | Vohra_2013 | irrelevant | 0 | 0 | Oleic acid is only a formulation excipient (liquid lipid) in docetaxel nanocarriers; no kinetic parameters for oleic acid itself are reported. |
| popPK | Wang_2007 | irrelevant | 0 | 0 | Oleic acid appears only as a skin-pretreatment penetration enhancer for morphine prodrugs; no kinetic parameters for oleic acid itself are reported. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | Oleic acid is only used as a permeation enhancer for scutellarin; no kinetic parameters of oleic acid itself are reported. |
| PGx | Wang_2008_2 | not_relevant | 0 | 0 | No gene variant/genotype effects on oleic acid PK/PD parameters are reported; the paper examines dietary vaccenic acid supplementation effects on lipid metabolism in rats. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | Oleic acid appears only as a formulation excipient (oleic acid polyethylene glycol glyceride) for dihydroartemisinin; no toxicokinetic parameters for oleic acid itself are reported. |
| popPK | Wei_2012 | irrelevant | 0 | 0 | Oleic acid appears only as an emulsion formulation excipient; kinetic parameters belong to ligustrazine, not oleic acid. |
| PGx | Wen_2021 | not_relevant | 2 | 3 | Oleic acid is only an excipient lipid in TMS-NLC formulation; no gene variant/genotype effect on oleic acid PK/PD parameters is reported. |
| popPK | Wu_2018 | irrelevant | 0 | 3 | Oleic acid appears only as particle substrate for DEHP partitioning; no toxicokinetic parameters of oleic acid itself. |
| PGx | Wu_2018_2 | not_relevant | 0 | 0 | No gene variant/genotype or pharmacogenomic effect on PK/PD of oleic acid is reported; oleic acid is merely a high-fat medium component in a disease model. |
| PGx | Xiao_2025 | not_relevant | 1 | 1 | Oleic acid is only used as a lipid-inducing reagent in a cell/animal model; no gene variant/genotype/phenotype effects on its PK or PD parameters are reported. |
| popPK | Yamaguchi_1994 | irrelevant | 0 | 0 | Oleic acid is used only as a lung-injury inducer (co-exposure), with no toxicokinetic parameters for oleic acid reported. |
| PGx | Yan_2025 | not_relevant | 1 | 3 | Oleic acid is measured as an endogenous metabolite altered by MTNR1A genotype, not as a drug with a PK/PD parameter; no pharmacogenomic drug-response effect is reported. |
| popPK | Yang_2012 | irrelevant | 2 | 1 | Oleic acid appears only as a dendrimer conjugation moiety modifying skin permeation; no kinetic parameters for oleic acid itself, and the relevant coefficients/permeation values are not shown numerically in the evidence. |
| PGx | Yang_2014 | not_relevant | 0 | 0 | Oleic acid is only a nanoparticle excipient; no gene-variant effect on its PK/PD is reported. |
| PGx | Yang_2019 | not_relevant | 0 | 0 | Oleic acid is only used as a protective co-treatment; no gene variant/genotype effect on its PK/PD parameters is reported (CYP1A1/1A2 concern elemicin bioactivation). |
| popPK | Yang_2024 | irrelevant | 1 | 2 | Oleic acid appears only as an in vitro treatment of fish hepatocytes to measure gene expression, with no kinetic parameters of oleic acid disposition reported. |
| popPK | Yang_2024_2 | irrelevant | 0 | 0 | Oleic acid used only as an in vitro treatment; no kinetic parameters reported. |
| popPK | Yu_2001 | irrelevant | 2 | 1 | Oleic acid appears only as a penetration enhancer; the kinetic parameters (partition coefficients, diffusion coefficients) belong to fluorescent probes, not oleic acid itself, and no numeric values for oleic acid are given. |
| popPK | Zhao_2015 | irrelevant | 0 | 0 | Genetic association study of FATP1 polymorphisms with meat quality; no kinetic parameters for oleic acid reported. |
| popPK | Zheng_2008 | irrelevant | 1 | 4 | Oleic acid is only a solvent/vehicle for praziquantel; the kinetic parameters (AUC, Cmax, bioavailability, partition coefficients) belong to PZQ, not oleic acid itself. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | This is a sheep feeding/meat-quality study of calcium nitrate; oleic acid appears only as an intramuscular fatty acid composition measurement, with no kinetic parameters (half-life, rate constants, partitions, etc.). |
| popPK | Zhu_2016 | irrelevant | 0 | 0 | Oleic acid is used only as a sorbent-modifying reagent; the kinetic parameters (partition coefficient, adsorption capacity) belong to naphthalene, not oleic acid's toxicokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boleic_acid%5D&amp;body=Drug%3A%20oleic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_oleic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-05 22:03 UTC</sub>
