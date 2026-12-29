// catalogue D10-019, bad form. INTENTIONAL (CWE-770): whole table returned with no limit.
@Get()
async list() {
  return this.itemRepository.find({});
}

async all() {
  return this.itemRepository.findAll();
}
