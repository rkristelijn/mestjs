// catalogue D10-019, safe form: schema max on the page size and an explicit take.
const Query = z.object({ pageSize: z.coerce.number().int().max(100).default(20) });

@Get()
async list(@Query() q: unknown) {
  const { pageSize } = Query.parse(q);
  return this.itemRepository.find({ take: pageSize });
}
